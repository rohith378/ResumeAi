const templates = new Set(['studio', 'developer', 'professional', 'graduate', 'hybrid',
  'classic', 'minimal', 'modern', 'minimal-image'])

export const templateForNewResume = template => templates.has(template) ? template : 'studio'
