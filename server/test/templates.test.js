import test from 'node:test'
import assert from 'node:assert/strict'
import Resume from '../models/Resume.js'
import { createResume, updateResume } from '../controllers/resumeController.js'
import { templateForNewResume } from '../models/template.js'

const userId = '000000000000000000000002'
function response() {
  return {
    code: 200,
    status(code) { this.code = code; return this },
    json(body) { this.body = body },
  }
}

test('Studio is the default for new drafts and legacy documents keep Classic', async t => {
  t.mock.method(Resume, 'create', async data => new Resume(data))
  const res = response()
  await createResume({ userId, body: { title: 'Test' } }, res)
  assert.equal(res.code, 201)
  assert.equal(res.body.resume.template, 'studio')
  assert.equal(res.body.resume.public, false)
  assert.equal(Resume.hydrate({ title: 'old' }).template, 'classic')
  assert.equal(templateForNewResume('invalid'), 'studio')
  for (const id of ['studio', 'developer', 'graduate', 'professional', 'hybrid', 'classic', 'modern', 'minimal', 'minimal-image']) {
    assert.equal(templateForNewResume(id), id)
  }
})

test('switching templates retains the new resume fields', async t => {
  const doc = new Resume({ userId, title: 'Portfolio' })
  const resumeId = doc._id.toString()
  t.mock.method(Resume, 'findOne', async () => doc)
  t.mock.method(doc, 'save', async () => { await doc.validate(); return doc })
  const res = response()
  const edits = {
    template: 'developer', personal_info: { github: 'https://github.com/example' },
    skills: ['Frontend: React, CSS'], project: [{ name: 'Demo', type: 'React', link: 'https://example.com' }],
    languages: 'English', availability: 'Immediate', certifications: 'Cloud',
  }
  await updateResume({ userId, body: { resumeId, resumeData: JSON.stringify(edits) } }, res)
  assert.equal(res.body.resume.template, 'developer')
  await updateResume({ userId, body: { resumeId, resumeData: { template: 'graduate' } } }, res)
  assert.equal(res.body.resume.template, 'graduate')
  assert.equal(doc.personal_info.github, edits.personal_info.github)
  assert.equal(doc.project[0].link, edits.project[0].link)
  assert.equal(doc.project[0].type, 'React')
  assert.equal(doc.skills[0], edits.skills[0])
  for (const field of ['languages', 'availability', 'certifications']) assert.equal(doc[field], edits[field])
})

test('PDF imports retain the chosen template and cannot set ownership or visibility', async t => {
  process.env.GROQ_API_KEY = 'test-only'
  const { uploadResume } = await import('../controllers/aiController.js')
  const { default: ai } = await import('../configs/ai.js')
  const extracted = { userId: 'other', template: 'modern', public: true, personal_info: { image: 'ignore', github: 'https://github.com/example' } }
  t.mock.method(ai.chat.completions, 'create', async () => ({ choices: [{ message: { content: JSON.stringify(extracted) } }] }))
  const save = t.mock.method(Resume, 'create', async data => new Resume(data))
  const res = response()
  await uploadResume({ userId, body: { template: 'developer', title: 'Draft', resumeText: 'Example' } }, res)
  assert.equal(res.code, 201)
  const stored = save.mock.calls[0].arguments[0]
  assert.equal(stored.template, 'developer')
  assert.equal(stored.public, false)
  assert.equal(stored.userId, userId)
  assert.equal(stored.personal_info.image, '')
  assert.equal(stored.personal_info.github, extracted.personal_info.github)
})
