'use client'

import { useState } from 'react'

const GOLD = '#D4AF37'
const CREAM = '#FAF7F0'

const features = [
  {
    icon: '👗',
    title: 'Model Placement',
    hindi: 'Real Model Pe Dikhao',
    desc: 'Apni jewelry ko AI models pe instantly place karo — alag-alag skin tones, poses, styles mein. Studio booking? Bilkul nahin chahiye.',
  },
  {
    icon: '📸',
    title: 'Catalogue Images',
    hindi: 'Professional Catalog Ready',
    desc: 'Print-ready catalogue images seconds mein. Retailers ko, exhibitions ke liye, ya website pe — sab ke liye perfect quality.',
  },
  {
    icon: '💎',
    title: 'Gemstone Color Change',
    hindi: 'Color Change, Ek Click Mein',
    desc: 'Ruby, Emerald, Sapphire, Amethyst — ek hi design mein saare colors. Customer ki pasand ke saath instantly match karo.',
  },
  {
    icon: '📱',
    title: 'Social Media Campaigns',
    hindi: 'Roz Naye Posts',
    desc: 'Instagram reels, WhatsApp status, Facebook ads — har platform ke liye size-perfect content. Festival campaigns bhi ready.',
  },
  {
    icon: '📊',
    title: 'Diamond & Gold Rates',
    hindi: 'Live Rates Integrate',
    desc: 'Aaj ke gold aur diamond rates ke saath price tags auto-update. Transparent pricing jo customers ka trust badhaye.',
  },
  {
    icon: '⚡',
    title: 'Bulk Generation',
    hindi: '500+ Designs, Ek Raat Mein',
    desc: 'Poora season collection ek saath process karo. Wedding season, Diwali, Akshaya Tritiya — pehle se taiyaar raho.',
  },
]

const steps = [
  {
    step: '01',
    icon: '📱',
    title: 'Photo Bhejo',
    desc: 'Apni jewelry ka photo WhatsApp pe ya app mein upload karo. Koi special camera nahin chahiye — phone ka normal photo kaafi hai.',
  },
  {
    step: '02',
    icon: '🤖',
    title: 'AI Kaam Kare',
    desc: 'Hamara AI instantly background remove karta hai, lighting perfect karta hai, aur model pe professionally place karta hai.',
  },
  {
    step: '03',
    icon: '✅',
    title: 'Download Karo',
    desc: 'Studio-quality images 60 seconds mein ready. Download karo, catalogue mein lagao, ya directly share karo.',
  },
]

const pricing = [
  {
    name: 'Starter',
    price: '₹5,999',
    period: '/month',
    tag: null,
    features: [
      '50 AI images/month',
      'Model placement',
      'Catalogue images',
      'WhatsApp delivery',
      '3 background styles',
      'Email support',
    ],
    cta: 'Shuru Karo',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '₹8,999',
    period: '/month',
    tag: 'MOST POPULAR',
    features: [
      '150 AI images/month',
      'All Starter features',
      'Gemstone color change',
      'Social media templates',
      'Live gold/diamond rates',
      'Priority support',
    ],
    cta: 'Badhte Raho',
    highlight: true,
  },
  {
    name: 'Studio',
    price: '₹13,999',
    period: '/month',
    tag: null,
    features: [
      '500 AI images/month',
      'All Growth features',
      'Bulk generation (500+)',
      'Custom backgrounds',
      'Festival campaign packs',
      'Dedicated manager',
    ],
    cta: 'Pro Bano',
    highlight: false,
  },
  {
    name: 'Enterprise',
    price: '₹16,999',
    period: '/month',
    tag: null,
    features: [
      'Unlimited AI images',
      'All Studio features',
      'API access',
      'White-label option',
      'Custom integrations',
      '24/7 priority support',
    ],
    cta: 'Baat Karo',
    highlight: false,
  },
]

const faqs = [
  {
    q: 'Kya meri jewelry ke designs safe hain?',
    a: 'Bilkul. Aapki designs sirf aapki hain. Hum kabhi bhi kisi ke saath share, sell, ya use nahin karte. Aapka data end-to-end encrypted hai — upload se lekar delivery tak. 30 din baad automatically delete ho jaata hai.',
  },
  {
    q: 'Kitne time mein images milti hain?',
    a: 'Sirf 60 seconds mein. WhatsApp pe photo bhejo, 1 minute mein studio-quality image aapke paas wapas hogi. Koi wait nahin, koi queue nahin — real-time processing.',
  },
  {
    q: 'Kya mujhe koi training leni padegi?',
    a: 'Bilkul nahin. Agar aap WhatsApp use kar sakte ho, Karat use kar sakte ho. Koi app download nahin, koi software seekhna nahin, koi technical knowledge nahin chahiye.',
  },
  {
    q: 'Kya ye real model pe dikha sakte hain?',
    a: 'Haan! Hamari AI different skin tones, poses, aur styling ke saath aapki jewelry professionally place karti hai. Multiple models available hain — aap apni target audience ke hisaab se choose kar sakte ho.',
  },
  {
    q: 'Agar image pasand nahi aayi toh?',
    a: 'Revisions milti hain — style, background, lighting, angle sab change kar sakte ho jab tak perfect na ho jaye. Growth plan se upar unlimited revisions hain.',
  },
  {
    q: 'Kya bulk orders handle kar sakte ho?',
    a: 'Haan, easily. Studio aur Enterprise plans mein 500+ designs ek saath process hoti hain. Wedding season, Diwali collection, ya poori catalogue — raat bhar mein ready.',
  },
  {
    q: 'Physical studio se kaise better hai ye?',
    a: 'Studio shoot mein ek design ki photo ke liye ₹500-2000 lagte hain, plus travel time, editing time, retakes. Karat mein har image ₹30-120 mein aati hai, 60 seconds mein. Mahine bhar mein lakhs ki bachat.',
  },
]

const trustPoints = [
  { icon: '🛡️', label: 'End-to-End Encrypted' },
  { icon: '🔐', label: 'No Data Sharing, Ever' },
  { icon: '🗑️', label: 'Auto-Delete After 30 Days' },
  { icon: '✅', label: 'GDPR & IT Act Compliant' },
  { icon: '🇮🇳', label: 'Made in India' },
]

const stats = [
  { num: '500+', label: 'Active Jewelers' },
  { num: '2M+', label: 'Images Generated' },
  { num: '60s', label: 'Avg Delivery Time' },
  { num: '98%', label: 'Satisfied Customers' },
]

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="min-h-screen" style={{ backgroundColor: CREAM }}>
      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 w-full z-50 border-b border-yellow-100"
        style={{ backgroundColor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 text-2xl font-bold" style={{ color: GOLD }}>
            ✦ Karat
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-yellow-600 transition-colors">Features</a>
            <a href="#how" className="hover:text-yellow-600 transition-colors">Kaise Kaam Karta Hai</a>
            <a href="#pricing" className="hover:text-yellow-600 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-yellow-600 transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 hover:scale-105 shadow-md"
              style={{ backgroundColor: GOLD }}
            >
              Free Trial Shuru Karo
            </a>
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
            {['features', 'how', 'pricing', 'faq'].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="block text-gray-700 font-medium py-2 hover:text-yellow-600"
                onClick={() => setMenuOpen(false)}
              >
                {id === 'how' ? 'Kaise Kaam Karta Hai' : id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
            <a
              href="#pricing"
              className="block text-center py-3 rounded-full font-bold text-white"
              style={{ backgroundColor: GOLD }}
              onClick={() => setMenuOpen(false)}
            >
              Free Trial Shuru Karo
            </a>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="pt-28 pb-20 px-4 text-center">
        <div className="max-w-5xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-8 border"
            style={{ color: GOLD, backgroundColor: '#FFF9E6', borderColor: '#F0D060' }}
          >
            ✨ India&apos;s First AI Jewelry Studio
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.1] tracking-tight mb-6">
            Stop spending{' '}
            <span
              className="relative"
              style={{ color: GOLD }}
            >
              lakhs on shoots
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                style={{ height: '8px' }}
              >
                <path
                  d="M0,8 Q75,2 150,8 Q225,14 300,8"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="text-xl sm:text-2xl font-bold text-gray-500 mb-3 tracking-wide">
            One photo. One minute. One catalog.
          </p>

          <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Apni jewelry ka photo{' '}
            <span className="font-semibold text-gray-700">WhatsApp pe bhejo.</span>{' '}
            60 seconds mein studio-quality images milti hain.{' '}
            <br className="hidden sm:block" />
            <span className="font-semibold text-gray-800">No studio. No editor. No learning.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-lg font-bold text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
              style={{ backgroundColor: GOLD }}
            >
              Abhi Try Karo — Free ✦
            </a>
            <a
              href="#how"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-lg font-semibold border-2 border-gray-200 text-gray-700 hover:border-yellow-400 hover:text-yellow-700 transition-all bg-white"
            >
              Kaise Kaam Karta Hai? →
            </a>
          </div>

          <p className="text-sm text-gray-400 font-medium">
            ✓ No credit card required &nbsp;·&nbsp; ✓ 7-day free trial &nbsp;·&nbsp; ✓ Cancel anytime
          </p>
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <section className="py-10 bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(({ num, label }) => (
              <div key={label}>
                <div className="text-3xl sm:text-4xl font-black mb-1" style={{ color: GOLD }}>
                  {num}
                </div>
                <div className="text-sm text-gray-500 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how" className="py-24 px-4" style={{ backgroundColor: CREAM }}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Sirf Teen Steps
          </h2>
          <p className="text-gray-500 mb-14 text-lg">
            Itna simple hai ki believe nahin hoga
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line on desktop */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200" />

            {steps.map(({ step, icon, title, desc }) => (
              <div
                key={step}
                className="relative p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 text-left"
              >
                <div className="text-5xl mb-5">{icon}</div>
                <div
                  className="absolute top-5 right-5 text-5xl font-black"
                  style={{ color: '#F5EFD0' }}
                >
                  {step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Sab Kuch Ek Jagah
          </h2>
          <p className="text-gray-500 mb-14 text-lg">
            Jo pehle 10 alag tools se hota tha, ab sirf ek se
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon, title, hindi, desc }) => (
              <div
                key={title}
                className="feature-card p-7 rounded-3xl border border-gray-100 hover:border-yellow-300 hover:shadow-xl transition-all text-left group cursor-default"
                style={{ backgroundColor: CREAM }}
              >
                <div className="text-4xl mb-4">{icon}</div>
                <div className="mb-1">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-yellow-700 transition-colors">
                    {title}
                  </h3>
                  <span className="text-xs font-semibold" style={{ color: GOLD }}>{hindi}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mt-2">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison ── */}
      <section className="py-20 px-4" style={{ backgroundColor: CREAM }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Studio vs Karat
          </h2>
          <p className="text-gray-500 mb-12 text-lg">Andar se dekho, bahar se samjho</p>

          <div className="overflow-x-auto rounded-3xl shadow-lg border border-gray-100">
            <table className="w-full min-w-[540px] bg-white">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="py-5 px-6 text-left text-sm font-semibold text-gray-500">Feature</th>
                  <th className="py-5 px-6 text-center text-sm font-semibold text-gray-400 bg-gray-50">
                    Traditional Studio
                  </th>
                  <th
                    className="py-5 px-6 text-center text-sm font-bold rounded-tr-3xl"
                    style={{ backgroundColor: '#FFF9E6', color: GOLD }}
                  >
                    ✦ Karat AI
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Cost per image', '₹500 – ₹2,000', '₹30 – ₹120'],
                  ['Delivery time', '2–7 days', '60 seconds'],
                  ['Setup needed', 'Studio, lights, models', 'Just WhatsApp'],
                  ['Editing', 'Extra charge', 'Included'],
                  ['Bulk discounts', 'Rarely', 'Always'],
                  ['Color variations', 'Re-shoot karo', 'One click'],
                  ['Available 24/7', '❌', '✅'],
                ].map(([feature, studio, karat], i) => (
                  <tr key={feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="py-4 px-6 text-sm font-medium text-gray-700">{feature}</td>
                    <td className="py-4 px-6 text-sm text-center text-gray-400">{studio}</td>
                    <td className="py-4 px-6 text-sm text-center font-bold" style={{ color: GOLD }}>
                      {karat}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Simple, Honest Pricing
          </h2>
          <p className="text-gray-500 mb-14 text-lg">
            Koi hidden charges nahin. Koi surprise bills nahin. Koi lock-in nahin.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {pricing.map(({ name, price, period, tag, features: planFeatures, cta, highlight }) => (
              <div
                key={name}
                className={`relative rounded-3xl border-2 flex flex-col transition-all ${
                  highlight
                    ? 'border-yellow-400 shadow-2xl scale-105 z-10'
                    : 'border-gray-100 bg-white hover:border-yellow-200 hover:shadow-lg'
                }`}
                style={highlight ? { background: 'linear-gradient(135deg, #D4AF37 0%, #C9A227 100%)' } : {}}
              >
                {tag && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs font-black px-4 py-1.5 rounded-full tracking-wide whitespace-nowrap">
                    {tag}
                  </div>
                )}

                <div className="p-6 flex flex-col h-full">
                  <h3 className={`text-xl font-bold mb-1 ${highlight ? 'text-white' : 'text-gray-900'}`}>
                    {name}
                  </h3>
                  <div className={`flex items-end gap-1 mb-6 ${highlight ? 'text-white' : 'text-gray-900'}`}>
                    <span className="text-4xl font-black">{price}</span>
                    <span className={`text-sm mb-1 ${highlight ? 'text-yellow-100' : 'text-gray-400'}`}>
                      {period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 flex-1 text-left mb-6">
                    {planFeatures.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-2 text-sm ${
                          highlight ? 'text-yellow-50' : 'text-gray-600'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold ${
                            highlight ? 'bg-white text-yellow-600' : 'bg-green-100 text-green-600'
                          }`}
                        >
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#"
                    className={`block w-full py-3.5 rounded-2xl font-bold text-center text-sm transition-all hover:opacity-90 hover:scale-105 ${
                      highlight ? 'bg-white text-yellow-700' : 'text-white'
                    }`}
                    style={!highlight ? { backgroundColor: GOLD } : {}}
                  >
                    {cta} →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-gray-50 rounded-2xl max-w-2xl mx-auto">
            <p className="text-sm text-gray-600">
              🎉 <strong>Sab plans mein 7-day free trial included hai.</strong>{' '}
              No credit card required. Monthly ya annual billing — aapki choice.
              Annual billing pe <span style={{ color: GOLD }} className="font-bold">20% extra discount</span>.
            </p>
          </div>
        </div>
      </section>

      {/* ── Trust Section ── */}
      <section className="py-24 px-4 bg-gray-950 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <div className="text-6xl mb-8">🔒</div>
          <h2 className="text-3xl sm:text-5xl font-black mb-6 leading-tight">
            Your designs stay yours.{' '}
            <span style={{ color: GOLD }}>Always.</span>
          </h2>
          <p className="text-gray-300 text-lg mb-4 leading-relaxed">
            Aapki jewelry designs — aapki mehnat, aapka dhandha, aapka future.
          </p>
          <p className="text-gray-400 leading-relaxed mb-10">
            Hum kabhi bhi aapka data share, sell, ya kisi aur ke liye use nahin karte.{' '}
            <strong className="text-white">End-to-end encryption</strong> se protect hain aapke designs —
            upload se lekar delivery tak. Aur 30 din baad automatically delete.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {trustPoints.map(({ icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border border-gray-700 bg-gray-900 text-gray-300"
              >
                <span>{icon}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <blockquote className="border-l-4 border-yellow-400 pl-6 text-left max-w-xl mx-auto">
            <p className="text-gray-300 italic text-lg leading-relaxed">
              &ldquo;Pehle darr lagta tha designs online bhejne mein. Karat pe aake confidence aaya —
              unka encryption aur privacy policy genuine hai.&rdquo;
            </p>
            <footer className="mt-3 text-sm text-gray-500">
              — Meena Agarwal, Jaipur Jewels
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 text-center mb-3">
            Sawaal Jawab
          </h2>
          <p className="text-gray-500 text-center mb-14 text-lg">
            Aksar pooche jaane wale sawaal — Hindi mein
          </p>

          <div className="space-y-3">
            {faqs.map(({ q, a }, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-100 overflow-hidden transition-all hover:border-yellow-200"
              >
                <button
                  className="w-full flex justify-between items-center p-6 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="pr-4 leading-snug">{q}</span>
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xl font-light transition-transform border"
                    style={{
                      color: GOLD,
                      borderColor: openFaq === i ? GOLD : '#E5E7EB',
                      backgroundColor: openFaq === i ? '#FFF9E6' : 'white',
                      transform: openFaq === i ? 'rotate(45deg)' : 'none',
                    }}
                  >
                    +
                  </span>
                </button>

                {openFaq === i && (
                  <div className="px-6 pb-6 text-gray-500 leading-relaxed text-sm border-t border-gray-100 pt-4">
                    {a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-4" style={{ backgroundColor: CREAM }}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-12">
            Unka Kehna Hai
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Ramesh Mehta',
                location: 'Surat, Gujarat',
                text: 'Pehle ek photo ke liye ₹1500 deta tha aur 3 din wait karta tha. Ab 60 rupaye mein 60 seconds mein. Yaar, yeh toh cheating hai!',
              },
              {
                name: 'Sunita Sharma',
                location: 'Jaipur, Rajasthan',
                text: 'Festival season mein 500 designs ka catalog ek raat mein ready ho gaya. Mera wholesaler toh believe hi nahin kar raha tha.',
              },
              {
                name: 'Arjun Krishnan',
                location: 'Chennai, Tamil Nadu',
                text: 'Instagram par followers 3x ho gaye jab se roz nayi photos daal raha hoon. Karat ne mera social media game badal diya.',
              },
            ].map(({ name, location, text }) => (
              <div key={name} className="bg-white rounded-3xl p-7 text-left shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: GOLD }}>★</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">&ldquo;{text}&rdquo;</p>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{name}</div>
                  <div className="text-gray-400 text-xs">{location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 px-4 text-center" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-6">✦</div>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-5 leading-tight">
            Ab bas karo studio pe
            <br />
            <span style={{ color: GOLD }}>paisa barbad karna</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            Aaj se hi shuru karo. 7 din free. Koi commitment nahin.
            <br />
            <span className="text-gray-300 font-medium">500+ jewelers ne already shuru kar diya hai.</span>
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-xl font-black text-white shadow-2xl hover:scale-105 transition-all"
            style={{ backgroundColor: GOLD }}
          >
            Free Trial Shuru Karo ✦
          </a>
          <p className="mt-6 text-sm text-gray-600">
            ✓ No credit card &nbsp;·&nbsp; ✓ 7-day free trial &nbsp;·&nbsp; ✓ Cancel anytime
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-12 px-4 bg-gray-950 text-gray-400">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="text-2xl font-black mb-3" style={{ color: GOLD }}>✦ Karat</div>
              <p className="text-sm text-gray-500 leading-relaxed">
                India&apos;s AI-powered jewelry catalog platform. Studio quality, WhatsApp simplicity.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-300 text-sm mb-3">Product</h4>
              <ul className="space-y-2 text-sm">
                {['Features', 'Pricing', 'How It Works', 'API Access'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-yellow-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-300 text-sm mb-3">Support</h4>
              <ul className="space-y-2 text-sm">
                {['WhatsApp Support', 'Documentation', 'Contact Us', 'Status'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-yellow-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-300 text-sm mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                {['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Data Security'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-yellow-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-600">
              © 2025 Karat. All rights reserved. Made with ♥ in India 🇮🇳
            </p>
            <p className="text-xs text-gray-600">
              GST No: 27XXXXX1234X1ZX &nbsp;·&nbsp; MSME Registered
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
