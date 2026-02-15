'use client'
import { useState } from 'react'

export default function Home() {
  const [isAR, setIsAR] = useState(false)

  return (
    <div dir={isAR ? 'rtl' : 'ltr'} className="min-h-screen bg-zinc-50">
      {/* Header with Language Toggle */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-zinc-900">Premium Export</div>
          <div className="flex items-center gap-3">
            {isAR && (
              <div className="text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                Arabic copy coming soon
              </div>
            )}
            <button
              onClick={() => setIsAR(!isAR)}
              className="px-4 py-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-sm font-medium transition-colors"
            >
              {isAR ? 'EN' : 'AR'}
            </button>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-block px-4 py-1.5 rounded-full bg-zinc-900 text-white text-sm font-medium mb-6">
                Premium Export
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 leading-tight">
                Export premium Japanese products — compliant, cold-chain ready, delivered reliably.
              </h1>
              <p className="text-lg text-zinc-600 mb-8">
                We coordinate procurement, export handling, documentation, and logistics for premium Japanese goods—built for Middle East buyers.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <div className="px-4 py-2 rounded-full bg-zinc-100 text-zinc-700 text-sm font-medium">
                  Compliance-ready
                </div>
                <div className="px-4 py-2 rounded-full bg-zinc-100 text-zinc-700 text-sm font-medium">
                  Cold chain options
                </div>
                <div className="px-4 py-2 rounded-full bg-zinc-100 text-zinc-700 text-sm font-medium">
                  Execution updates
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#consult"
                  className="px-8 py-4 rounded-full bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-colors"
                >
                  Request consultation
                </a>
                <a
                  href="#how-it-works"
                  className="px-8 py-4 rounded-full border-2 border-zinc-900 text-zinc-900 font-medium hover:bg-zinc-50 transition-colors"
                >
                  How it works
                </a>
              </div>
            </div>

            {/* What We Export Box */}
            <div className="bg-white rounded-3xl p-8 border border-zinc-200">
              <h3 className="text-xl font-bold text-zinc-900 mb-6">What we export</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Premium fruits', 'Matcha & tea', 'Skincare & cosmetics', 'Health devices', 'Craft & gifts', 'Japan-only items'].map((item) => (
                  <div key={item} className="px-4 py-2 rounded-full bg-zinc-100 text-zinc-700 text-sm font-medium">
                    {item}
                  </div>
                ))}
              </div>
              <p className="text-sm text-zinc-500">
                You describe the destination and constraints. We execute procurement {isAR ? '←' : '→'} documentation {isAR ? '←' : '→'} logistics.
              </p>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Premium fruits', desc: 'Cold-chain planning and quality control from Japan to destination.' },
              { title: 'Matcha & tea', desc: 'Export-ready packaging, provenance, and documentation support.' },
              { title: 'Beauty & skincare', desc: 'Category handling with compliance-aware export workflow.' },
              { title: 'Craft & gifting', desc: 'Premium presentation for B2B and VIP gifting use cases.' }
            ].map((cat) => (
              <div key={cat.title} className="bg-white rounded-3xl p-6 border border-zinc-200 flex flex-col">
                <h3 className="text-xl font-bold text-zinc-900 mb-3">{cat.title}</h3>
                <p className="text-zinc-600 mb-6 flex-grow">{cat.desc}</p>
                <a
                  href="#consult"
                  className="inline-block px-6 py-3 rounded-full bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-colors text-center"
                >
                  Request export plan
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* CASE EXAMPLES */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-zinc-900 mb-8">Case examples</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-8 border border-zinc-200">
              <h3 className="text-xl font-bold text-zinc-900 mb-4">Premium fruit export (cold-chain)</h3>
              <ul className="space-y-2 mb-6">
                <li className="text-zinc-600 flex items-start gap-2">
                  <span className="text-zinc-400 mt-1">•</span>
                  <span>Quality checks + packing</span>
                </li>
                <li className="text-zinc-600 flex items-start gap-2">
                  <span className="text-zinc-400 mt-1">•</span>
                  <span>Timeline coordination</span>
                </li>
              </ul>
              <div className="px-4 py-2 rounded-full bg-zinc-100 text-zinc-700 text-sm font-medium inline-block">
                Delivered with milestone updates
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-zinc-200">
              <h3 className="text-xl font-bold text-zinc-900 mb-4">Matcha export for VIP gifting</h3>
              <ul className="space-y-2 mb-6">
                <li className="text-zinc-600 flex items-start gap-2">
                  <span className="text-zinc-400 mt-1">•</span>
                  <span>Documentation-ready packaging</span>
                </li>
                <li className="text-zinc-600 flex items-start gap-2">
                  <span className="text-zinc-400 mt-1">•</span>
                  <span>Presentation aligned to VIP</span>
                </li>
              </ul>
              <div className="px-4 py-2 rounded-full bg-zinc-100 text-zinc-700 text-sm font-medium inline-block">
                Dispatched discreetly
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM → SOLUTION */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-3xl p-8 border border-zinc-200">
              <h3 className="text-xl font-bold text-zinc-900 mb-4">Problem</h3>
              <p className="text-zinc-600">
                Exporting from Japan is documentation-heavy, time-sensitive, and risky without on-the-ground execution.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-zinc-200">
              <h3 className="text-xl font-bold text-zinc-900 mb-4">Solution</h3>
              <p className="text-zinc-600">
                We coordinate procurement, compliance checks, cold-chain options, and reliable delivery—quietly.
              </p>
            </div>
          </div>

          {/* Inline CTA */}
          <div className="bg-zinc-900 rounded-3xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-3">Need a premium export plan this week?</h3>
            <p className="text-zinc-300 mb-6">
              Send product category, destination, timeline, and constraints. We reply with feasibility and next steps.
            </p>
            <a
              href="#consult"
              className="inline-block px-8 py-4 rounded-full bg-white text-zinc-900 font-medium hover:bg-zinc-100 transition-colors"
            >
              Request consultation
            </a>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-zinc-900 mb-12">How it works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { num: '1', title: 'Intake', desc: 'Product + destination brief' },
              { num: '2', title: 'Plan', desc: 'Feasibility + export route' },
              { num: '3', title: 'Procure', desc: 'Procurement + inspection' },
              { num: '4', title: 'Prepare', desc: 'Packaging + labeling' },
              { num: '5', title: 'Compliance', desc: 'Documents + export handling' },
              { num: '6', title: 'Deliver', desc: 'Shipping + execution updates' }
            ].map((step) => (
              <div key={step.num} className="bg-white rounded-3xl p-6 border border-zinc-200">
                <div className="w-12 h-12 rounded-full bg-zinc-900 text-white flex items-center justify-center text-xl font-bold mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-zinc-900 mb-2">{step.title}</h3>
                <p className="text-zinc-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-zinc-900 mb-12">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {[
              {
                tier: 'Standard',
                bullets: ['Standard timeline', 'Documentation support', 'Email updates']
              },
              {
                tier: 'Priority',
                bullets: ['Expedited handling', 'Cold-chain options', 'Real-time tracking']
              },
              {
                tier: 'Concierge',
                bullets: ['White-glove service', 'Custom packaging', 'Dedicated coordinator']
              }
            ].map((plan) => (
              <div key={plan.tier} className="bg-white rounded-3xl p-8 border border-zinc-200">
                <h3 className="text-2xl font-bold text-zinc-900 mb-6">{plan.tier}</h3>
                <ul className="space-y-3 mb-8">
                  {plan.bullets.map((bullet, i) => (
                    <li key={i} className="text-zinc-600 flex items-start gap-2">
                      <span className="text-zinc-400 mt-1">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#consult"
                  className="block w-full px-6 py-3 rounded-full bg-zinc-900 text-white text-center font-medium hover:bg-zinc-800 transition-colors"
                >
                  Request consultation
                </a>
              </div>
            ))}
          </div>
          <p className="text-sm text-zinc-500 text-center">
            Final fees depend on product category, destination, and urgency.
          </p>
        </section>

        {/* TRUST LAYER */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Authenticity/QA', desc: 'Verified sourcing and quality assurance for every export.' },
              { title: 'Compliance', desc: 'Export documentation and regulatory requirements handled.' },
              { title: 'Discretion', desc: 'Confidential handling for sensitive or high-value shipments.' },
              { title: 'Execution updates', desc: 'Milestone tracking and proactive communication throughout.' }
            ].map((trust) => (
              <div key={trust.title} className="bg-white rounded-3xl p-6 border border-zinc-200">
                <h3 className="text-lg font-bold text-zinc-900 mb-3">{trust.title}</h3>
                <p className="text-zinc-600 text-sm">{trust.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-zinc-900 mb-8">FAQ</h2>
          <div className="space-y-4">
            {[
              {
                q: 'What destinations do you support?',
                a: 'We primarily serve Middle East markets, with established routes to UAE, Saudi Arabia, Qatar, and Kuwait. Other destinations can be evaluated on request.'
              },
              {
                q: 'Can you handle cold-chain?',
                a: 'Yes. We coordinate temperature-controlled logistics for perishable items like premium fruits, with quality checks at origin and destination.'
              },
              {
                q: 'How do you manage export documentation?',
                a: 'We prepare all required export documents, certificates of origin, and compliance paperwork in coordination with Japanese authorities and destination customs.'
              }
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-zinc-200">
                <h3 className="text-lg font-bold text-zinc-900 mb-2">{faq.q}</h3>
                <p className="text-zinc-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONSULTATION */}
        <section id="consult" className="max-w-3xl mx-auto px-6 py-16">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-zinc-200">
            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Request consultation</h2>
            <p className="text-zinc-600 mb-8">
              Share your export requirements and we'll respond with feasibility and next steps.
            </p>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Name</label>
                <input
                  type="text"
                  dir="ltr"
                  className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Email / WhatsApp</label>
                <input
                  type="text"
                  dir="ltr"
                  className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  placeholder="your@email.com or +1234567890"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Request</label>
                <textarea
                  dir="ltr"
                  rows={5}
                  className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  placeholder="Product category, destination, timeline, constraints..."
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="px-8 py-4 rounded-full bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-colors"
                >
                  Send request
                </button>
                <a
                  href="#how-it-works"
                  className="px-8 py-4 rounded-full border-2 border-zinc-900 text-zinc-900 font-medium hover:bg-zinc-50 transition-colors text-center"
                >
                  How it works
                </a>
              </div>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-zinc-200">
          <div className="text-center text-zinc-500 text-sm">
            © 2026 Premium Export. Built for Middle East buyers.
          </div>
        </footer>
      </main>
    </div>
  )
}
