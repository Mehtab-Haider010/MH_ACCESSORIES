import React, { useState } from 'react'
import { supabase } from '../utils/supabaseClient'

export default function Contact() {
  const year = new Date().getFullYear()
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null) // 'success' | 'error'

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setStatus(null)





    // fhsjdhfksjdhgksljdhfwuileeyiotugerhlgueohirughwio4ueeeeee
    const form = e.currentTarget
    const name = form.name.value.trim()
    const email = form.email.value.trim()
    const subject = form.subject.value.trim()
    const message = form.message.value.trim()

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([{ name, email, subject, message }])

      if (error) throw error

      setStatus('success')
      form.reset()
    } catch (error) {
      console.error('Error sending message:', error)

      // Fallback to mailto
      const to = 'mehtabhaidar1@gmail.com'
      const finalSubject = subject || `MH Accessories Contact: ${name || 'Inquiry'}`
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
      const mailto = `mailto:${to}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`
      window.location.href = mailto

      setStatus('fallback')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">Get in <span className="text-yellow-400 tracking-wide">Touch</span></h1>
          <p className="mt-4 text-neutral-300 text-lg">We love hearing from creators. Reach out with questions, requests, or feedback.</p>
        </section>

        <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
            <h2 className="text-2xl font-bold">Contact Form</h2>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-lg bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">We have received your message and will reply to you shortly.</span>
              </div>
            )}

            {status === 'fallback' && (
              <div className="mb-6 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                Database unavailable. Opened your email client instead. Please send the email to complete your inquiry.
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                Failed to send message. Please try again.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-1">
                <label className="block text-sm text-neutral-400">Name</label>
                <input name="name" type="text" className="mt-1 w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-400" required disabled={loading} />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm text-neutral-400">Email</label>
                <input name="email" type="email" className="mt-1 w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-400" required disabled={loading} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm text-neutral-400">Subject</label>
                <input name="subject" type="text" className="mt-1 w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-400" disabled={loading} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm text-neutral-400">Message</label>
                <textarea name="message" rows="6" className="mt-1 w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-400" required disabled={loading} />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center rounded-lg bg-yellow-400 px-5 py-2.5 text-neutral-950 font-semibold hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
            <h3 className="text-xl font-bold">Contact Details</h3>
            <div className="mt-4 space-y-4 text-neutral-300">
              <div>
                <div className="text-neutral-400 text-sm">Email</div>
                <a href="mailto:mehtabhaidar1@gmail.com" className="text-yellow-400">mehtabhaidar1@gmail.com</a>
              </div>
              <div>
                <div className="text-neutral-400 text-sm">Phone</div>
                <a href="tel:+923262810636" className="text-yellow-400">+923262810636</a>
              </div>
              <div className="text-sm text-neutral-400">{year} MH Accessories</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
