"use client";

import { useState } from "react";

export default function WaitlistCTA() {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would POST to your API
    setSubmitted(true);
  };

  return (
    <section id="waitlist" className="py-24 dark-gradient relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-yellow-500/5 blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-4 py-1.5 mb-8">
          <span className="text-yellow-400 text-sm">🎁 First 100 jewelers get 3 months free</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          Ready to transform
          <br />
          <span className="gold-text">your jewellery business?</span>
        </h2>
        <p className="text-gray-400 text-lg mb-10">
          Join 200+ Indian jewelers on the waitlist. We'll reach out when your spot is ready.
        </p>

        {submitted ? (
          <div className="bg-green-900/20 border border-green-700/40 rounded-2xl p-8">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-white text-xl font-bold mb-2">You're on the list!</h3>
            <p className="text-gray-400">
              We'll WhatsApp you when your spot is ready. In the meantime, share Karat with fellow jewelers.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-gray-900 border border-yellow-900/40 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-500/70 transition-colors"
              />
              <input
                type="text"
                placeholder="City (e.g., Mumbai)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                className="bg-gray-900 border border-yellow-900/40 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-500/70 transition-colors"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex flex-1 bg-gray-900 border border-yellow-900/40 rounded-xl overflow-hidden focus-within:border-yellow-500/70 transition-colors">
                <span className="flex items-center px-3 text-gray-400 text-sm border-r border-yellow-900/40">
                  🇮🇳 +91
                </span>
                <input
                  type="tel"
                  placeholder="WhatsApp number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  pattern="[0-9]{10}"
                  className="flex-1 bg-transparent text-white placeholder-gray-500 px-4 py-3 text-sm focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="sm:w-auto gold-gradient text-black font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity text-sm whitespace-nowrap"
              >
                Join Waitlist →
              </button>
            </div>
            <p className="text-gray-600 text-xs">
              By joining, you agree to receive a WhatsApp message from us. No spam, ever.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
