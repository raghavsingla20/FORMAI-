const plans = [
  {
    name: "Starter",
    hindi: "शुरुआत",
    price: "₹999",
    period: "/month",
    description: "Perfect for small jewellery shops just getting started with AI.",
    features: [
      "Up to 500 WhatsApp messages/month",
      "Customer query handling",
      "Live gold & silver rates",
      "Basic order tracking",
      "Daily summary report",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Professional",
    hindi: "प्रोफेशनल",
    price: "₹2,499",
    period: "/month",
    description: "For growing jewellery shops that need full AI automation.",
    features: [
      "Unlimited WhatsApp messages",
      "Everything in Starter",
      "Full inventory management",
      "Custom order workflows",
      "Payment reminders",
      "Multi-staff access",
      "Priority support",
    ],
    cta: "Get early access",
    highlighted: true,
  },
  {
    name: "Enterprise",
    hindi: "एंटरप्राइज़",
    price: "Custom",
    period: "",
    description: "For jewellery chains and large businesses with multiple branches.",
    features: [
      "Everything in Professional",
      "Multi-location support",
      "Custom AI training",
      "ERP/POS integration",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    cta: "Contact us",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 dark-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-yellow-500 text-sm font-semibold tracking-widest uppercase mb-3">
            Simple pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Plans that <span className="gold-text">grow with you</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 flex flex-col ${
                plan.highlighted
                  ? "bg-gradient-to-b from-yellow-500/10 to-yellow-900/10 border-2 border-yellow-500/60"
                  : "bg-gray-900 border border-yellow-900/30"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="gold-gradient text-black text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl">{plan.name}</h3>
                <p className="text-yellow-600 text-xs mb-3">{plan.hindi}</p>
                <div className="flex items-end gap-1 mb-2">
                  <span className={`text-4xl font-bold ${plan.highlighted ? "gold-text" : "text-white"}`}>
                    {plan.price}
                  </span>
                  {plan.period && <span className="text-gray-400 text-sm mb-1">{plan.period}</span>}
                </div>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                className={`w-full text-center py-3 rounded-full font-semibold text-sm transition-all ${
                  plan.highlighted
                    ? "gold-gradient text-black hover:opacity-90"
                    : "border border-yellow-600/50 text-yellow-400 hover:bg-yellow-500/10"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          All plans include a 14-day free trial. GST applicable.
        </p>
      </div>
    </section>
  );
}
