import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Send } from 'lucide-react'

const CallToAction = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    const subject = encodeURIComponent(`Message from ${formData.name}`)
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)
    window.location.href = `mailto:bijivemularohith@gmail.com?subject=${subject}&body=${body}`
    setTimeout(() => {
      setSent(true)
      setSending(false)
      setFormData({ name: '', email: '', message: '' })
    }, 1000)
  }

  return (
    <div className='bg-[#f0faf4] py-20'>

      {/* CTA Section */}
      <div className='max-w-5xl mx-auto px-6 mb-24'>
        <div className='bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl px-8 py-16 text-center text-white relative overflow-hidden'>
          <div className='absolute w-64 h-64 bg-white/10 rounded-full blur-3xl -top-10 -left-10 pointer-events-none' />
          <div className='absolute w-48 h-48 bg-white/10 rounded-full blur-3xl -bottom-10 -right-10 pointer-events-none' />
          <h2 className='text-3xl md:text-4xl font-bold mb-4 relative z-10'>Ready to land your dream job?</h2>
          <p className='text-emerald-100 max-w-md mx-auto mb-8 relative z-10'>
            Build a professional resume in minutes with AI assistance — completely free to start.
          </p>
          <Link to='/app' className='inline-flex items-center gap-2 px-8 py-3.5 bg-white text-emerald-600 font-bold rounded-full hover:bg-emerald-50 transition-colors shadow-lg relative z-10'>
            Get Started Free <ArrowRight className='size-4' />
          </Link>
        </div>
      </div>

      {/* Contact Section */}
      <div id='contact' className='max-w-3xl mx-auto px-6'>
        <div className='text-center mb-10'>
          <span className='inline-flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-4 py-1.5 mb-4'>
            <Send className='size-3.5' /> Contact
          </span>
          <h2 className='text-3xl md:text-4xl font-extrabold text-emerald-950 uppercase tracking-wide'>Get In Touch</h2>
          <p className='mt-3 text-gray-400 text-sm'>Have a question or just want to say hi? Drop a message below.</p>
        </div>

        <div className='bg-white rounded-3xl border border-emerald-100 shadow-sm p-8'>
          {sent ? (
            <div className='flex flex-col items-center justify-center py-10 gap-4'>
              <div className='w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-200'>
                <Send className='size-7 text-emerald-500' />
              </div>
              <h3 className='text-xl font-semibold text-gray-800'>Message Sent!</h3>
              <p className='text-sm text-gray-400'>Thanks for reaching out. I'll get back to you soon.</p>
              <button onClick={() => setSent(false)} className='mt-2 text-sm text-emerald-600 hover:underline'>Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className='space-y-4'>
              <div className='grid md:grid-cols-2 gap-4'>
                <input
                  type='text'
                  placeholder='Your name'
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  className='w-full px-5 py-3.5 bg-[#f0faf4] border border-emerald-100 rounded-full text-gray-800 text-sm placeholder-gray-400 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all'
                  required
                />
                <input
                  type='email'
                  placeholder='Your email'
                  value={formData.email}
                  onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                  className='w-full px-5 py-3.5 bg-[#f0faf4] border border-emerald-100 rounded-full text-gray-800 text-sm placeholder-gray-400 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all'
                  required
                />
              </div>
              <input
                type='text'
                placeholder='Your message'
                value={formData.message}
                onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                className='w-full px-5 py-3.5 bg-[#f0faf4] border border-emerald-100 rounded-full text-gray-800 text-sm placeholder-gray-400 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all'
                required
              />
              <div className='flex justify-center pt-2'>
                <button
                  type='submit'
                  disabled={sending}
                  className='flex items-center gap-2 px-12 py-3.5 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold text-sm uppercase tracking-widest rounded-full transition-all shadow-md shadow-emerald-200 disabled:opacity-60'
                >
                  <Send className='size-4' />
                  {sending ? 'Sending...' : 'Send'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

    </div>
  )
}

export default CallToAction
