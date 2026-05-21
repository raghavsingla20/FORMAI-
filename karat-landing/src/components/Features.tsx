const features = [
  {
    icon: "💬",
    title: "Customer Query Handling",
    hindi: "ग्राहक सवालों का जवाब",
    description:
      "Karat instantly answers customer questions about rates, designs, availability, and custom orders — in Hindi, English, or Hinglish.",
  },
  {
    icon: "📦",
    title: "Order Tracking",
    hindi: "ऑर्डर ट्रैकिंग",
    description:
      "Track every custom order from placement to delivery. Get instant updates and notify customers automatically on WhatsApp.",
  },
  {
    icon: "🪙",
    title: "Live Gold Rate Updates",
    hindi: "लाइव सोने का भाव",
    description:
      "Karat fetches live gold and silver rates and shares them with your customers on WhatsApp — with your custom margins applied.",
  },
  {
    icon: "📊",
    title: "Inventory Management",
    hindi: "स्टॉक मैनेजमेंट",
    description:
      "Update stock, track items, and get low-inventory alerts — all by sending a WhatsApp message to Karat.",
  },
  {
    icon: "🔔",
    title: "Smart Reminders",
    hindi: "स्मार्ट रिमाइंडर",
    description:
      "Never miss a collection date, repair deadline, or payment due. Karat sends timely reminders to you and your customers.",
  },
  {
    icon: "📈",
    title: "Daily Business Reports",
    hindi: "दैनिक रिपोर्ट",
    description:
      "Get a daily summary of orders, revenue, pending payments, and inventory — delivered to your WhatsApp every morning.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-yellow-500 text-sm font-semibold tracking-widest uppercase mb-3">
            Everything you need
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Run your jewellery shop
            <br />
            <span className="gold-text">smarter, not harder</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Karat handles the repetitive tasks so you can focus on what matters — crafting beautiful
            jewellery and serving your customers.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-gray-900 border border-yellow-900/30 rounded-2xl p-6 hover:border-yellow-500/50 transition-all group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
                {feature.icon}
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">{feature.title}</h3>
              <p className="text-yellow-600 text-xs mb-3 font-medium">{feature.hindi}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
