import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen dark-gradient flex items-center justify-center overflow-hidden pt-16">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-yellow-500/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-yellow-600/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-yellow-500/3 blur-3xl" />
      </div>

      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-4 py-1.5 mb-8">
          <div className="w-2 h-2 rounded-full bg-green-400 pulse-gold" />
          <span className="text-yellow-400 text-sm font-medium">Now in Beta · Joining waitlist open</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Your Jewellery Business{" "}
          <br className="hidden sm:block" />
          <span className="gold-text">on WhatsApp, Automated.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-4">
          Karat is an AI assistant for Indian jewelers that handles customer queries, tracks orders,
          manages inventory, and sends updates — all through WhatsApp.
        </p>

        <p className="text-yellow-600 text-base font-medium mb-10">
          जेवेलरी बिज़नेस को डिजिटल बनाएं, बिना कोई नई app सीखे।
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#waitlist"
            className="w-full sm:w-auto gold-gradient text-black font-bold px-8 py-4 rounded-full text-lg hover:opacity-90 transition-opacity shadow-lg shadow-yellow-500/20"
          >
            Join the Waitlist →
          </a>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-white border border-white/20 px-8 py-4 rounded-full text-lg hover:border-yellow-500/50 hover:text-yellow-400 transition-all"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            See how it works
          </a>
        </div>

        {/* WhatsApp preview mockup */}
        <div className="relative mx-auto max-w-sm float-animation">
          <div className="bg-gray-900 rounded-3xl p-4 border border-yellow-900/40 shadow-2xl shadow-yellow-500/10">
            {/* WhatsApp header */}
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-700">
              <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black font-bold text-sm">K</div>
              <div className="text-left">
                <p className="text-white text-sm font-semibold">Karat Assistant</p>
                <p className="text-green-400 text-xs">● Online</p>
              </div>
            </div>

            {/* Chat messages */}
            <div className="flex flex-col gap-3 text-left">
              <div className="bg-gray-700 rounded-2xl rounded-tl-sm px-4 py-2 max-w-xs">
                <p className="text-white text-sm">Kal 3 tola gold aaya. Update kar do.</p>
                <p className="text-gray-400 text-xs mt-1">10:02 AM</p>
              </div>

              <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-2xl rounded-tr-sm px-4 py-2 max-w-xs self-end">
                <p className="text-yellow-100 text-sm">✅ Done! 3 tola gold added to inventory. Current stock: 47.5 tola. Want me to notify your supplier?</p>
                <p className="text-yellow-500/70 text-xs mt-1">10:02 AM ✓✓</p>
              </div>

              <div className="bg-gray-700 rounded-2xl rounded-tl-sm px-4 py-2 max-w-xs">
                <p className="text-white text-sm">Sharma ji ka order ready hai?</p>
                <p className="text-gray-400 text-xs mt-1">10:03 AM</p>
              </div>

              <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-2xl rounded-tr-sm px-4 py-2 max-w-xs self-end">
                <p className="text-yellow-100 text-sm">📦 Sharma ji ka necklace set ready hai. Shall I send them a WhatsApp notification?</p>
                <p className="text-yellow-500/70 text-xs mt-1">10:03 AM ✓✓</p>
              </div>
            </div>
          </div>
        </div>

        {/* Social proof */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-yellow-400 font-bold text-2xl">200+</span>
            <span>jewelers on waitlist</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-600" />
          <div className="flex items-center gap-2">
            <span className="text-yellow-400 font-bold text-2xl">15+</span>
            <span>cities across India</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-600" />
          <div className="flex items-center gap-2">
            <span className="text-yellow-400 font-bold text-2xl">4.9★</span>
            <span>from beta users</span>
          </div>
        </div>
      </div>
    </section>
  );
}
