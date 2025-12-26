import React from 'react'

export default function Warranty() {
  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">Limited <span className="text-yellow-400 tracking-wide">Warranty</span></h1>
          <p className="mt-4 text-neutral-300 text-lg">Our products are built to perform. If something goes wrong due to a manufacturing defect, we’ve got you covered.</p>
        </section>

        <section className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
              <h2 className="text-2xl font-bold">Coverage</h2>
              <ul className="mt-4 space-y-3 text-neutral-300">
                <li><span className="text-yellow-400 font-semibold">Defects:</span> Covers manufacturing defects in materials and workmanship</li>
                <li><span className="text-yellow-400 font-semibold">Period:</span> 12 months from the date of purchase unless otherwise stated</li>
                <li><span className="text-yellow-400 font-semibold">Resolution:</span> Repair, replacement, or equivalent credit at our discretion</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
              <h2 className="text-2xl font-bold">Not Covered</h2>
              <ul className="mt-4 space-y-3 text-neutral-300">
                <li>Normal wear and tear, cosmetic damage, or accidental damage</li>
                <li>Misuse, improper handling, unauthorized modifications, or third-party repairs</li>
                <li>Damage from liquid exposure unless explicitly rated for it</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
              <h2 className="text-2xl font-bold">How to Make a Claim</h2>
              <ol className="mt-4 space-y-3 text-neutral-300 list-decimal list-inside">
                <li>Locate your order number and proof of purchase</li>
                <li>Document the issue with photos or a brief video if possible</li>
                <li>Email our support team with the details for next steps</li>
              </ol>
              <a href="mailto:mehtabhaidar1@gmail.com?subject=Warranty%20Claim%20-%20MH%20Accessories" className="mt-6 inline-flex items-center justify-center rounded-lg bg-yellow-400 px-5 py-2.5 text-neutral-950 font-semibold hover:bg-yellow-300 transition">Start a Warranty Claim</a>
            </div>
          </div>

          <aside className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 h-max">
            <h3 className="text-xl font-bold">Quick Facts</h3>
            <ul className="mt-4 space-y-3 text-neutral-300">
              <li><span className="text-yellow-400 font-semibold">Period:</span> 12 months standard</li>
              <li><span className="text-yellow-400 font-semibold">Proof:</span> Keep your receipt or order confirmation</li>
              <li><span className="text-yellow-400 font-semibold">Support:</span> Fast, creator-friendly assistance</li>
            </ul>
          </aside>
        </section>
      </div>
    </div>
  )
}
