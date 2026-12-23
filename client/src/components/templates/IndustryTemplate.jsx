import { webLink } from '../../utils/templates'

const orders = {
  studio: ['summary', 'experience', 'projects', 'education', 'skills'],
  developer: ['summary', 'skills', 'projects', 'experience', 'education'],
  professional: ['summary', 'experience', 'education', 'skills', 'projects'],
  graduate: ['education', 'projects', 'skills', 'experience', 'summary'],
  hybrid: ['summary', 'skills', 'experience', 'projects', 'education'],
}

function date(value) {
  if (!value) return ''
  const match = value.match(/^(\d{4})-(0[1-9]|1[0-2])/)
  if (!match) return value
  return new Date(+match[1], +match[2] - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function LinkText({ url, children }) {
  const href = webLink(url)
  return href ? <a target="_blank" rel="noopener noreferrer" href={href}>{children}</a> : <span>{url}</span>
}

function Details({ text, bullets }) {
  const lines = (text || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  if (!lines.length) return null
  const marker = /^[·•*-]\s*/
  if (!bullets && lines.length === 1 && !marker.test(lines[0])) return <p>{text}</p>
  return <ul>{lines.map((line, i) => <li key={i}>{line.replace(marker, '')}</li>)}</ul>
}

function Skills({ skills }) {
  const grouped = skills.filter(s => s.includes(':'))
  const plain = skills.filter(s => !s.includes(':'))
  return <>
    {grouped.map((s, i) => {
      const pos = s.indexOf(':') + 1
      return <p key={i}><b>{s.slice(0, pos)}</b> {s.slice(pos).trim()}</p>
    })}
    {plain.length > 0 && <p>{plain.join(', ')}</p>}
  </>
}

export function ExtraDetails({ data }) {
  if (!data.languages && !data.availability && !data.certifications) return null
  return <section className="cv-extra">
    <h2>Additional information</h2>
    {data.certifications && <p><b>Certifications:</b> {data.certifications}</p>}
    <div className="cv-inline">
      {data.languages && <span><b>Languages:</b> {data.languages}</span>}
      {data.availability && <span><b>Availability:</b> {data.availability}</span>}
    </div>
  </section>
}

export default function IndustryTemplate({ data, variant, accentColor }) {
  const { personal_info: info = {}, professional_summary, skills = [], project = [], education = [], experience = [] } = data
  const dev = variant === 'developer'
  const jobs = experience.filter(e => e.position || e.company || e.description || e.start_date || e.end_date)
  const dates = job => job.is_current ? '9999' : job.end_date || job.start_date || ''
  if (variant === 'professional' || variant === 'hybrid') jobs.sort((a, b) => dates(b).localeCompare(dates(a)))
  const projects = project.filter(p => p.name || p.description || p.type || p.link)
  const schools = education.filter(e => e.degree || e.institution || e.field || e.graduation_date || e.gpa)
  const sections = {
    summary: [dev ? 'Professional summary' : 'Profile', professional_summary?.trim() && <p>{professional_summary}</p>],
    skills: [dev ? 'Technical skills' : 'Skills', skills.some(Boolean) && <Skills skills={skills.filter(Boolean)} />],
    projects: ['Projects', projects.length > 0 && projects.map((item, index) =>
      <div className="cv-item" key={index}>
        <h3>{item.name}{item.link && <>{item.name && ' | '}<LinkText url={item.link}>Live Demo</LinkText></>}</h3>
        {item.type && <div className="cv-stack">{item.type}</div>}
        <Details text={item.description} bullets={dev || variant === 'graduate'} />
      </div>
    )],
    experience: ['Experience', jobs.length > 0 && jobs.map((item, index) =>
      <div className="cv-item" key={index}>
        <h3 className="cv-pair"><span>{[item.position, item.company].filter(Boolean).join(' · ')}</span>
          <span>{[date(item.start_date), item.is_current ? 'Present' : date(item.end_date)].filter(Boolean).join(' – ')}</span>
        </h3>
        <Details text={item.description} bullets={variant !== 'studio'} />
      </div>
    )],
    education: ['Education', schools.length > 0 && schools.map((item, index) => {
      const future = item.graduation_date?.slice(0, 7) > new Date().toISOString().slice(0, 7)
      return <div className="cv-item" key={index}>
        <h3>{item.institution}</h3>
        <p>{[
          [item.degree, item.field].filter(Boolean).join(' in '),
          item.gpa && (/^(c?gpa|grade)/i.test(item.gpa) ? item.gpa : (dev ? 'CGPA: ' : 'GPA: ') + item.gpa),
          item.graduation_date && (future ? 'Expected graduation: ' : '') + date(item.graduation_date),
        ].filter(Boolean).join(' | ')}</p>
      </div>
    })],
  }
  return <article className={'cv cv-' + variant} style={{ '--ink-accent': accentColor }}>
    <header>
      <h1>{info.full_name || 'Your Name'}</h1>
      {info.profession && <div className="cv-role">{info.profession}</div>}
      <div className="cv-contacts">
        {info.location && <span>{info.location}</span>}
        {info.phone && <span>{info.phone}</span>}
        {info.email && <a href={'mailto:' + info.email}>{info.email}</a>}
        {dev && (info.location || info.phone || info.email) && (info.website || info.github || info.linkedin) && <br />}
        {info.website && <LinkText url={info.website}>Portfolio</LinkText>}
        {info.github && <LinkText url={info.github}>GitHub</LinkText>}
        {info.linkedin && <LinkText url={info.linkedin}>LinkedIn</LinkText>}
      </div>
    </header>
    {orders[variant].map(key => {
      const [title, content] = sections[key]
      return content ? <section key={key} className={'cv-' + key}><h2>{title}</h2>{content}</section> : null
    })}
    <ExtraDetails data={data} />
  </article>
}
