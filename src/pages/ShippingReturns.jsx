import React from 'react'

export default function ShippingReturns() {
  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">Shipping <span className="text-yellow-400 tracking-wide">& Returns</span></h1>
          <p className="mt-4 text-neutral-300 text-lg">Clear, fair, and fast. Here’s how we get your gear to you and what to do if you need to send something back.</p>
        </section>

        <section className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
            <h2 className="text-2xl font-bold">Shipping</h2>
            <ul className="mt-4 space-y-3 text-neutral-300">
              <li><span className="text-yellow-400 font-semibold">Processing:</span> 1–2 business days</li>
              <li><span className="text-yellow-400 font-semibold">Domestic Delivery:</span> 2–5 business days</li>
              <li><span className="text-yellow-400 font-semibold">International:</span> 7–14 business days (customs may vary)</li>
              <li><span className="text-yellow-400 font-semibold">Tracking:</span> Provided via email as soon as the order ships</li>
            </ul>
            <div className="mt-6 text-sm text-neutral-400">Please ensure your address details are correct to avoid delays.</div>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
            <h2 className="text-2xl font-bold">Returns</h2>
            <ul className="mt-4 space-y-3 text-neutral-300">
              <li><span className="text-yellow-400 font-semibold">Window:</span> 14-day return period from delivery</li>
              <li><span className="text-yellow-400 font-semibold">Condition:</span> Unused, in original packaging with all accessories</li>
              <li><span className="text-yellow-400 font-semibold">Exceptions:</span> Clearance items and consumables may be final sale</li>
              <li><span className="text-yellow-400 font-semibold">Refunds:</span> Issued to original payment method after inspection</li>
            </ul>
            <div className="mt-6 text-sm text-neutral-400">To initiate a return, contact support with your order number.</div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
          <h3 className="text-xl font-bold">Start a Return</h3>
          <p className="mt-2 text-neutral-300">Email our team and we’ll guide you through the process.</p>
          <a href="mailto:mehtabhaidar1@gmail.com?subject=Return%20Request%20-%20MH%20Accessories" className="mt-5 inline-flex items-center justify-center rounded-lg bg-yellow-400 px-5 py-2.5 text-neutral-950 font-semibold hover:bg-yellow-300 transition">Request Return</a>
        </section>
      </div>
    </div>
  )
}
