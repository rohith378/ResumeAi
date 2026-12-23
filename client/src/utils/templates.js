export const templates = [
  { id: 'studio', name: 'Studio', description: 'Clean headings and a crisp blue accent.' },
  { id: 'developer', name: 'Developer', description: 'Technical skills, project bullets and demo links.' },
  { id: 'graduate', name: 'Graduate', description: 'Education and projects first for campus hiring.' },
  { id: 'professional', name: 'Professional', description: 'Work history first, with recent roles at the top.' },
  { id: 'hybrid', name: 'Hybrid', description: 'Skills up front, followed by work experience.' },
  { id: 'classic', name: 'Classic', description: 'Centered header and traditional spacing.' },
  { id: 'minimal', name: 'Minimal', description: 'Simple type with generous white space.' },
  { id: 'modern', name: 'Modern', description: 'A bold header in your accent color.' },
  { id: 'minimal-image', name: 'Minimal Image', description: 'A two-column layout with a profile photo.' },
]

export const templateName = id => templates.find(t => t.id === id)?.name ?? 'Classic'

// Fictional content only. Never insert a sample into a user's saved resume.
export const example = {
  personal_info: {
    full_name: 'Aanya Rao', profession: 'Full Stack Developer', email: 'aanya@example.com',
    location: 'Bengaluru, India', website: 'https://example.com', github: 'https://github.com/example',
  },
  professional_summary: 'Software engineer building fast, accessible web applications. I work across React interfaces, Node.js services and the data that connects them.',
  skills: ['Languages: JavaScript, TypeScript, Python, SQL', 'Frontend: React, HTML, CSS', 'Backend: Node.js, Express, PostgreSQL, MongoDB', 'Tools: Git, Docker, Figma'],
  experience: [
    { position: 'Software Engineer', company: 'Leafline', start_date: '2024-07', is_current: true, description: 'Built an inventory dashboard for 12 retail teams using React and Node.js.\nCut report load times by 35% with indexed queries and caching.' },
    { position: 'Engineering Intern', company: 'Fieldwork', start_date: '2024-01', end_date: '2024-06', description: 'Created accessible checkout components and wrote automated tests for the payment flow.' },
  ],
  project: [
    { name: 'Open Shelf', type: 'React, Node.js, MongoDB', link: 'https://example.com', description: 'Built a library app that lets readers borrow and share books locally.\nAdded full-text search, reading lists and email reminders.' },
    { name: 'Trail Notes', type: 'TypeScript, Express, PostgreSQL', description: 'Designed a collaborative trip planner with shared routes and offline notes.' },
  ],
  education: [{ institution: 'City Institute of Technology', degree: 'B.Tech', field: 'Computer Science', graduation_date: '2024-05-01', gpa: '8.6/10' }],
  languages: 'English, Hindi, Kannada',
}

export function webLink(raw) {
  const value = raw?.trim()
  if (!value || /\s/.test(value)) return
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : 'https://' + value)
    if (['https:', 'http:'].includes(url.protocol) && url.hostname.includes('.')) return url.href
  } catch { return }
}
