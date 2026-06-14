export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Shopify A/B Testing
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          A/B Test Upsell Popups That{' '}
          <span className="text-[#58a6ff]">Actually Convert</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Inject customizable upsell popups into your Shopify store, run split tests on designs, timing, and offers, and watch revenue climb with real-time analytics.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $19/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">No credit card required to try. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-[#8b949e]">
          <div><span className="text-white font-semibold text-xl block">3.2x</span>avg revenue lift</div>
          <div><span className="text-white font-semibold text-xl block">500+</span>stores running tests</div>
          <div><span className="text-white font-semibold text-xl block">&lt;5 min</span>setup time</div>
        </div>
      </section>

      {/* Features row */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: '⚡', title: 'One-Click Install', desc: 'Paste a snippet or use our Shopify app — live in minutes.' },
          { icon: '🎯', title: 'Smart Targeting', desc: 'Trigger popups by cart value, product, or exit intent.' },
          { icon: '📊', title: 'Live Analytics', desc: 'Track impressions, clicks, and revenue per variant in real time.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Growth</p>
          <p className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#8b949e] mb-6">For stores doing $10k+ / month</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              'Unlimited A/B tests',
              'Up to 3 Shopify stores',
              'Real-time conversion dashboard',
              'Exit-intent & cart triggers',
              'Email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it integrate with my Shopify store?',
              a: 'You add a single JavaScript snippet to your Shopify theme, or install our Shopify app. The popup engine loads asynchronously so it never slows your store.'
            },
            {
              q: 'How are A/B tests split?',
              a: 'Visitors are randomly assigned to a variant on first visit and kept consistent via a cookie. You control the traffic split (e.g. 50/50 or 80/20) from the dashboard.'
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Cancel from your billing portal with one click. You keep access until the end of your billing period with no questions asked.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-8">
        &copy; {new Date().getFullYear()} Upsell A/B Tester. All rights reserved.
      </footer>
    </main>
  )
}
