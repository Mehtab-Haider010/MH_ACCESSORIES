export default function About() {
  const year = new Date().getFullYear()
  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">About <span className="text-yellow-400 tracking-wide">MH Accessories</span></h1>
          <p className="mt-4 text-neutral-300 text-lg">We help creators capture their vision with premium cameras, lenses, accessories, and parts—curated for reliability and performance.</p>
        </section>

        <section className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6">
            <div className="text-3xl font-extrabold text-yellow-400">10k+</div>
            <div className="text-neutral-300 mt-1">Happy customers</div>
          </div>
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6">
            <div className="text-3xl font-extrabold text-yellow-400">1,000+</div>
            <div className="text-neutral-300 mt-1">Products in stock</div>
          </div>
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6">
            <div className="text-3xl font-extrabold text-yellow-400">24/7</div>
            <div className="text-neutral-300 mt-1">Support available</div>
          </div>
        </section>

        <section id="contact" className="mt-12">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
            <h2 className="text-2xl font-bold">Contact Us</h2>
            <p className="text-neutral-300 mt-1">Questions or custom requests? We’re here to help.</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="text-neutral-400">Email</div>
                <a href="mailto:mehtabhaidar1@gmail.com" className="text-yellow-400">mehtabhaidar1@gmail.com</a>
              </div>
              <div>
                <div className="text-neutral-400">Phone</div>
                <a href="tel:+923262810636" className="text-yellow-400">+923262810636</a>
              </div>
            </div>
            <div className="mt-6 text-neutral-400 text-sm"> {year} MH Accessories</div>
          </div>
        </section>
      </div>
    </div>
  )
}
