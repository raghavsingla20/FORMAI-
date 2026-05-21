"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Do I need to download any new app?",
    answer:
      "No! Karat works entirely through WhatsApp. If you already use WhatsApp, you're ready to go. Just connect your WhatsApp Business account and start using Karat immediately.",
  },
  {
    question: "Kya Karat Hindi mein baat kar sakta hai?",
    answer:
      "Bilkul! Karat Hindi, English, aur Hinglish — teeno mein baat kar sakta hai. Aap jo language use karte hain, Karat bhi wahi bolega.",
  },
  {
    question: "How secure is my business data?",
    answer:
      "Your data is encrypted end-to-end and stored on secure Indian servers. We never share your business information with third parties. You can delete your data anytime.",
  },
  {
    question: "Can Karat handle multiple customer conversations at once?",
    answer:
      "Yes! Karat can handle hundreds of customer conversations simultaneously, 24/7 — something a human assistant simply cannot do.",
  },
  {
    question: "What if Karat gives a wrong answer?",
    answer:
      "Karat is trained on your specific business data and is highly accurate. But if a question is beyond its knowledge, it will politely let the customer know and alert you to follow up manually.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Most jewelers are fully set up in under 10 minutes. Our onboarding team will guide you through connecting your WhatsApp and setting up your product catalogue.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 bg-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-yellow-500 text-sm font-semibold tracking-widest uppercase mb-3">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Common <span className="gold-text">questions</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`border rounded-xl overflow-hidden transition-all ${
                open === idx ? "border-yellow-500/50" : "border-yellow-900/30"
              } bg-gray-900`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left"
                onClick={() => setOpen(open === idx ? null : idx)}
              >
                <span className="text-white font-medium text-sm pr-4">{faq.question}</span>
                <span className={`text-yellow-500 transition-transform flex-shrink-0 ${open === idx ? "rotate-45" : ""}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              {open === idx && (
                <div className="px-6 pb-4">
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
