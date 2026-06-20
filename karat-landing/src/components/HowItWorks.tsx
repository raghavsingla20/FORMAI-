const steps = [
  {
    step: "01",
    title: "Sign up & connect",
    description:
      "Register your jewellery shop with Karat. We connect your WhatsApp Business number to the AI in minutes.",
    detail: "No app downloads. No complicated setup. Just your existing WhatsApp.",
  },
  {
    step: "02",
    title: "Tell Karat about your shop",
    description:
      "Share your product catalogue, pricing, and business hours. Karat learns your shop inside out.",
    detail: "Send it over WhatsApp or let our team help you onboard.",
  },
  {
    step: "03",
    title: "Karat takes over routine tasks",
    description:
      "Customer questions, order updates, inventory entries, rate sharing — Karat handles it all automatically.",
    detail: "Available 24/7. Responds in seconds. Speaks Hindi & English.",
  },
  {
    step: "04",
    title: "You focus on growth",
    description:
      "Review daily reports, handle complex decisions, and build customer relationships while Karat manages the rest.",
    detail: "You're always in control. Override or customize anytime.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 dark-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-yellow-500 text-sm font-semibold tracking-widest uppercase mb-3">
            Simple setup
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Up and running in{" "}
            <span className="gold-text">under 10 minutes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            No technical skills needed. If you can use WhatsApp, you can use Karat.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/40 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {steps.map((item, idx) => (
              <div key={item.step} className="relative flex flex-col items-center text-center">
                {/* Step number */}
                <div className="relative z-10 w-16 h-16 rounded-full gold-gradient flex items-center justify-center text-black font-bold text-xl mb-6 shadow-lg shadow-yellow-500/20">
                  {idx + 1}
                </div>

                {/* Content */}
                <div className="bg-gray-900/60 border border-yellow-900/30 rounded-2xl p-5 w-full">
                  <div className="text-yellow-600 text-xs font-bold tracking-widest mb-2">{item.step}</div>
                  <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                  <p className="text-yellow-600/80 text-xs italic">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp emphasis */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-green-900/20 border border-green-700/30 rounded-2xl px-6 py-4">
            <svg className="w-8 h-8 text-green-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <div className="text-left">
              <p className="text-green-400 font-semibold text-sm">Works on WhatsApp Business</p>
              <p className="text-gray-400 text-xs">No new apps. No logins. Just WhatsApp.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
