export default function AdditionalForm({ data, update }) {
  return <div className="space-y-5">
    <h3>Additional information</h3>
    <p className="muted">Only the fields you fill in will appear on the page.</p>
    {[['certifications','Certifications','Cloud practitioner, 2026'], ['languages','Languages','English, Telugu'], ['availability','Availability','Open to internships and full-time roles']].map(([key, label, example]) =>
      <label className="field" key={key}>{label}
        <input placeholder={example} value={data[key] || ''} onChange={e => update(key, e.target.value)} />
      </label>
    )}
  </div>
}
