import React from 'react'

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border border-neutral-800 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-4 bg-neutral-900 hover:bg-neutral-800 transition"
      >
        <span className="text-left font-semibold text-neutral-100">{q}</span>
        <span className="ml-4 text-yellow-400">{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && (
        <div className="px-5 py-4 bg-neutral-950 text-neutral-300 border-t border-neutral-800">
          {a}
        </div>
      )}
    </div>
  )
}

export default function FAQs() {
  const [open, setOpen] = React.useState(0)
  const faqs = [
    {
      q: 'What payment methods do you accept?',
      a: 'We currently accept only Cash on Delivery. Please pay in cash when your order arrives.'
    },
    {
      q: 'How long does delivery take?',
      a: 'Domestic orders typically arrive in 2–5 business days after processing. International orders may take 7–14 business days depending on customs.'
    },
    {
      q: 'Can I return my order?',
      a: 'Yes, returns are accepted within 14 days of delivery in unused condition with original packaging. See Shipping & Returns for details.'
    },
    {
      q: 'Do your products come with a warranty?',
      a: 'Most products include a limited warranty covering manufacturing defects. Please refer to our Warranty page for coverage specifics.'
    },
    {
      q: 'How do I track my order?',
      a: 'You will receive a tracking link via email once your order ships. You can also contact support if you need assistance.'
    }
  ]

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">Frequently Asked <span className="text-yellow-400 tracking-wide">Questions</span></h1>
          <p className="mt-4 text-neutral-300 text-lg">Quick answers to common questions about orders, shipping, returns, and warranty.</p>
        </section>

        <section className="mt-10 grid gap-4 max-w-3xl">
          {faqs.map((item, idx) => (
            <FaqItem
              key={idx}
              q={item.q}
              a={item.a}
              isOpen={open === idx}
              onToggle={() => setOpen(open === idx ? -1 : idx)}
            />
          ))}
        </section>

        <section className="mt-10 rounded-2xl border border-neutral-800 bg-neutral-900 p-8 max-w-3xl">
          <h2 className="text-xl font-bold">Still need help?</h2>
          <p className="mt-2 text-neutral-300">Email our support team and we’ll get back to you shortly.</p>
          <a href="mailto:mehtabhaidar1@gmail.com?subject=Support%20Request%20-%20MH%20Accessories" className="mt-5 inline-flex items-center justify-center rounded-lg bg-yellow-400 px-5 py-2.5 text-neutral-950 font-semibold hover:bg-yellow-300 transition">Contact Support</a>
        </section>
      </div>
    </div>
  )
}
