import { createElement } from 'react'
import { BriefcaseBusiness, Globe, Linkedin, Mail, MapPin, Phone, User } from 'lucide-react'
import toast from 'react-hot-toast'
import ProfilePhoto from './ProfilePhoto'

const fields = [
  ['full_name', 'Full Name', User, 'text', true],
  ['email', 'Email Address', Mail, 'email', true],
  ['phone', 'Phone Number', Phone, 'tel'],
  ['location', 'Location', MapPin, 'text'],
  ['profession', 'Profession', BriefcaseBusiness, 'text'],
  ['linkedin', 'LinkedIn Profile', Linkedin, 'url'],
  ['website', 'Personal Website', Globe, 'url'],
]

export default function PersonalInfoForm({ data, onChange, photo, onPhoto, removeBackground, setRemoveBackground }) {
  const image = photo || data.image

  const selectPhoto = event => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      toast.error('Choose a JPEG, PNG or WebP photo up to 5 MB.')
      return
    }
    onPhoto(file)
  }

  return (
    <div className="space-y-5">
      <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
      <div className="flex gap-3 items-center">
        <label className="cursor-pointer rounded-full focus-within:ring-2 focus-within:ring-emerald-500">
          {image ? (
            <ProfilePhoto image={image} alt="Profile photo" className="size-16 rounded-full object-cover ring ring-slate-200" />
          ) : (
            <User className="size-16 rounded-full bg-slate-100 p-4 text-slate-500" />
          )}
          <input id="profile-photo" type="file" aria-label="Profile photo" accept="image/jpeg,image/png,image/webp"
            className="sr-only" onChange={selectPhoto} />
        </label>
        <div className="text-sm">
          <label htmlFor="profile-photo" className="cursor-pointer font-medium text-emerald-700 hover:underline">
            {image ? 'Change photo' : 'Upload photo'}
          </label>
          <p className="text-xs text-gray-500">JPEG, PNG or WebP up to 5 MB. Use the Minimal Image template to show your photo.</p>
          {photo && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={removeBackground} className="accent-emerald-600"
                  onChange={e => setRemoveBackground(e.target.checked)} />
                Remove background on save
              </label>
              <button type="button" className="text-sm text-gray-600 underline" onClick={() => onPhoto(null)}>Cancel photo change</button>
            </div>
          )}
        </div>
      </div>
      {fields.map(([key, label, Icon, type, required]) => (
        <div key={key} className="space-y-1">
          <label htmlFor={key} className="flex items-center gap-2 text-sm font-medium text-gray-600">
            {createElement(Icon, { className: "size-4" })} {label}
            {required && <span className="text-red-500">*</span>}
          </label>
          <input id={key} type={type} value={data[key] || ''} onChange={e => onChange({ ...data, [key]: e.target.value })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder={`Enter your ${label.toLowerCase()}`} required={required} />
        </div>
      ))}
    </div>
  )
}
