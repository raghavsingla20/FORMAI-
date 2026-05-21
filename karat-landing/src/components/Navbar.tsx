"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-yellow-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center text-black font-bold text-sm">
              K
            </div>
            <span className="text-xl font-bold text-white">
              Karat<span className="gold-text">.</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-yellow-400 text-sm transition-colors">Features</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-yellow-400 text-sm transition-colors">How it works</a>
            <a href="#testimonials" className="text-gray-300 hover:text-yellow-400 text-sm transition-colors">Testimonials</a>
            <a href="#pricing" className="text-gray-300 hover:text-yellow-400 text-sm transition-colors">Pricing</a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              Log in
            </a>
            <a
              href="#waitlist"
              className="gold-gradient text-black text-sm font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
            >
              Get Early Access
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-yellow-900/30 flex flex-col gap-4">
            <a href="#features" className="text-gray-300 hover:text-yellow-400 text-sm" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-yellow-400 text-sm" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#testimonials" className="text-gray-300 hover:text-yellow-400 text-sm" onClick={() => setMenuOpen(false)}>Testimonials</a>
            <a href="#pricing" className="text-gray-300 hover:text-yellow-400 text-sm" onClick={() => setMenuOpen(false)}>Pricing</a>
            <a
              href="#waitlist"
              className="gold-gradient text-black text-sm font-semibold px-4 py-2 rounded-full text-center"
              onClick={() => setMenuOpen(false)}
            >
              Get Early Access
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
