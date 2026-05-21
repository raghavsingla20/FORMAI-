const testimonials = [
  {
    name: "Ramesh Agarwal",
    shop: "Agarwal Jewellers, Jaipur",
    avatar: "RA",
    quote:
      "Pehle customers ko gold rate batane mein time lagta tha. Ab Karat automatically bhej deta hai. Bahut time bachta hai.",
    stars: 5,
  },
  {
    name: "Sunita Mehta",
    shop: "Mehta Gold House, Surat",
    avatar: "SM",
    quote:
      "My son showed me Karat and now I run my shop so easily. Customers are happy because they get quick replies even at night.",
    stars: 5,
  },
  {
    name: "Vijay Kumar",
    shop: "VK Jewellers, Ludhiana",
    avatar: "VK",
    quote:
      "Order tracking was my biggest headache. Now I just message Karat and it updates everything. My customers love it.",
    stars: 5,
  },
  {
    name: "Priya Sharma",
    shop: "Sharma Ornaments, Indore",
    avatar: "PS",
    quote:
      "Inventory management was always manual. Ab Karat sab handle karta hai. Mujhe sirf check karna hota hai.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-yellow-500 text-sm font-semibold tracking-widest uppercase mb-3">
            Jewelers love Karat
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Trusted by jewelers{" "}
            <span className="gold-text">across India</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            From Jaipur to Surat, jewelers are transforming their businesses with Karat.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-900 border border-yellow-900/30 rounded-2xl p-6 hover:border-yellow-500/40 transition-all flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-5 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black font-bold text-xs flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.shop}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cities */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm mb-4">Jewelers in our beta from:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Mumbai", "Jaipur", "Surat", "Delhi", "Hyderabad", "Chennai", "Ludhiana", "Indore", "Ahmedabad", "Kolkata"].map(
              (city) => (
                <span
                  key={city}
                  className="bg-gray-900 border border-yellow-900/30 text-gray-300 text-sm px-4 py-1.5 rounded-full"
                >
                  {city}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
