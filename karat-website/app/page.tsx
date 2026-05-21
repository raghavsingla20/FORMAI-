'use client'

import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C97A;
    --gold-dark: #8B6914;
    --gold-pale: #F5E6C0;
    --cream: #FAF7F0;
    --cream-dark: #F0EAD6;
    --ink: #1A1209;
    --ink-mid: #3D2E0F;
    --ink-light: #6B5A3A;
    --ink-faint: #9C8A6A;
    --white: #FFFFFF;
    --whatsapp: #25D366;
    --serif: 'Cormorant Garamond', Georgia, serif;
    --sans: 'DM Sans', system-ui, sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--sans);
    background: var(--cream);
    color: var(--ink);
    overflow-x: hidden;
  }

  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: radial-gradient(circle, rgba(201,168,76,0.12) 1px, transparent 1px);
    background-size: 28px 28px;
    pointer-events: none;
    z-index: 0;
  }

  /* NAV */
  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    padding: 20px 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: all 0.4s ease;
  }
  .nav.scrolled {
    background: rgba(250, 247, 240, 0.95);
    backdrop-filter: blur(12px);
    padding: 14px 40px;
    box-shadow: 0 1px 0 rgba(201,168,76,0.2);
  }
  .nav-logo {
    font-family: var(--serif);
    font-size: 28px;
    font-weight: 600;
    color: var(--gold-dark);
    letter-spacing: 0.05em;
    text-decoration: none;
  }
  .nav-links {
    display: flex;
    gap: 36px;
    list-style: none;
  }
  .nav-links a {
    font-size: 14px;
    font-weight: 500;
    color: var(--ink-light);
    text-decoration: none;
    letter-spacing: 0.02em;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--gold-dark); }
  .nav-cta {
    background: var(--gold);
    color: var(--ink);
    padding: 10px 24px;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    letter-spacing: 0.02em;
    transition: all 0.2s;
    border: none;
    cursor: pointer;
  }
  .nav-cta:hover {
    background: var(--gold-dark);
    color: var(--white);
    transform: translateY(-1px);
  }
  .nav-mobile-btn {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--ink);
    font-size: 24px;
  }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 120px 40px 80px;
    position: relative;
    z-index: 1;
  }
  .hero-inner { max-width: 900px; }
  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(201,168,76,0.12);
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 100px;
    padding: 6px 16px;
    font-size: 12px;
    font-weight: 600;
    color: var(--gold-dark);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 32px;
    animation: fadeUp 0.8s ease both;
  }
  .hero-badge-dot {
    width: 6px; height: 6px;
    background: var(--gold);
    border-radius: 50%;
    animation: pulse 2s ease infinite;
  }
  .hero-h1 {
    font-family: var(--serif);
    font-size: clamp(52px, 8vw, 96px);
    font-weight: 600;
    line-height: 1.0;
    color: var(--ink);
    margin-bottom: 8px;
    animation: fadeUp 0.8s ease 0.1s both;
  }
  .hero-h1 em { font-style: italic; color: var(--gold); }
  .hero-tagline {
    font-family: var(--serif);
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 400;
    font-style: italic;
    color: var(--gold-dark);
    margin-bottom: 32px;
    line-height: 1.2;
    animation: fadeUp 0.8s ease 0.2s both;
  }
  .hero-sub {
    font-size: 18px;
    color: var(--ink-light);
    line-height: 1.7;
    max-width: 600px;
    margin: 0 auto 16px;
    font-weight: 400;
    animation: fadeUp 0.8s ease 0.3s both;
  }
  .hero-maggi {
    font-size: 15px;
    color: var(--ink-faint);
    font-style: italic;
    margin-bottom: 48px;
    animation: fadeUp 0.8s ease 0.35s both;
  }
  .hero-maggi strong { color: var(--gold-dark); font-style: normal; }
  .hero-btns {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 40px;
    animation: fadeUp 0.8s ease 0.4s both;
  }
  .btn-primary {
    background: var(--gold);
    color: var(--ink);
    padding: 16px 36px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 700;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: all 0.25s;
    letter-spacing: 0.02em;
  }
  .btn-primary:hover {
    background: var(--gold-dark);
    color: var(--white);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(139,105,20,0.3);
  }
  .btn-secondary {
    background: transparent;
    color: var(--gold-dark);
    padding: 16px 36px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    text-decoration: none;
    border: 1.5px solid var(--gold);
    cursor: pointer;
    transition: all 0.25s;
  }
  .btn-secondary:hover {
    background: rgba(201,168,76,0.1);
    transform: translateY(-2px);
  }
  .hero-trust {
    display: flex;
    gap: 32px;
    justify-content: center;
    flex-wrap: wrap;
    animation: fadeUp 0.8s ease 0.5s both;
  }
  .trust-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--ink-light);
    font-weight: 500;
  }
  .trust-check {
    width: 18px; height: 18px;
    background: rgba(34,197,94,0.15);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    color: #16a34a;
    flex-shrink: 0;
  }

  /* STRIP */
  .strip {
    background: var(--ink);
    color: var(--gold-pale);
    padding: 18px 40px;
    text-align: center;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.05em;
    position: relative;
    z-index: 1;
    overflow: hidden;
  }
  .strip-inner {
    display: flex;
    gap: 48px;
    justify-content: center;
    flex-wrap: wrap;
    align-items: center;
  }
  .strip-item {
    display: flex;
    align-items: center;
    gap: 10px;
    white-space: nowrap;
  }
  .strip-dot {
    width: 4px; height: 4px;
    background: var(--gold);
    border-radius: 50%;
  }

  /* HOW IT WORKS */
  .maggi-section {
    padding: 100px 40px;
    text-align: center;
    position: relative;
    z-index: 1;
  }
  .section-eyebrow {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 20px;
  }
  .section-h2 {
    font-family: var(--serif);
    font-size: clamp(36px, 5vw, 64px);
    font-weight: 600;
    line-height: 1.1;
    color: var(--ink);
    margin-bottom: 20px;
  }
  .section-h2 em { font-style: italic; color: var(--gold); }
  .section-sub {
    font-size: 17px;
    color: var(--ink-light);
    max-width: 560px;
    margin: 0 auto 64px;
    line-height: 1.7;
  }
  .steps-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    max-width: 860px;
    margin: 0 auto;
    background: rgba(201,168,76,0.15);
    border-radius: 20px;
    overflow: hidden;
  }
  .step-card {
    background: var(--white);
    padding: 48px 36px;
    text-align: center;
    transition: background 0.3s;
  }
  .step-card:hover { background: #FFFBF2; }
  .step-num {
    font-family: var(--serif);
    font-size: 72px;
    font-weight: 300;
    color: rgba(201,168,76,0.25);
    line-height: 1;
    margin-bottom: 16px;
  }
  .step-icon { font-size: 36px; margin-bottom: 16px; }
  .step-title {
    font-family: var(--serif);
    font-size: 22px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 10px;
  }
  .step-desc { font-size: 14px; color: var(--ink-light); line-height: 1.6; }

  /* WHATSAPP DEMO */
  .demo-section {
    padding: 100px 40px;
    background: var(--cream-dark);
    position: relative;
    z-index: 1;
  }
  .demo-inner {
    max-width: 1000px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }
  .demo-text .section-eyebrow { color: var(--gold-dark); }
  .demo-text .section-h2 { color: var(--ink); margin-bottom: 20px; }
  .demo-text .section-h2 em { color: var(--gold); }
  .demo-text p {
    color: var(--ink-light);
    font-size: 16px;
    line-height: 1.7;
    margin-bottom: 20px;
  }
  .demo-text p.hindi-note {
    font-size: 14px;
    color: var(--ink-faint);
    font-style: italic;
    margin-bottom: 32px;
  }

  .wa-phone-wrap { display: flex; justify-content: center; }
  .wa-phone {
    width: 300px;
    border-radius: 36px;
    overflow: hidden;
    box-shadow:
      0 40px 80px rgba(26,18,9,0.18),
      0 0 0 10px #1a1209,
      0 0 0 12px #3D2E0F;
    background: #fff;
  }

  .wa-status-bar {
    background: #075E54;
    padding: 8px 18px 4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
    color: #fff;
    font-weight: 600;
  }
  .wa-status-icons { display: flex; gap: 4px; align-items: center; font-size: 10px; }

  .wa-header {
    background: #075E54;
    padding: 8px 14px 12px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .wa-back { color: rgba(255,255,255,0.85); font-size: 20px; line-height:1; }
  .wa-avatar {
    width: 36px; height: 36px;
    background: #25D366;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
    font-family: var(--serif);
  }
  .wa-contact-info { flex: 1; }
  .wa-contact-name { font-size: 15px; font-weight: 600; color: #fff; line-height: 1.2; }
  .wa-contact-status { font-size: 11px; color: rgba(255,255,255,0.75); }
  .wa-header-icons { display: flex; gap: 18px; color: rgba(255,255,255,0.85); font-size: 15px; }

  .wa-chat-bg {
    background: #EFE7DD;
    padding: 10px 8px;
    min-height: 340px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    overflow: hidden;
  }

  .wa-date-chip { text-align: center; margin: 4px 0 8px; }
  .wa-date-chip span {
    background: rgba(255,255,255,0.65);
    color: rgba(0,0,0,0.45);
    font-size: 11px;
    padding: 4px 10px;
    border-radius: 8px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.08);
  }

  .wa-msg { display: flex; margin-bottom: 2px; }
  .wa-msg.received { justify-content: flex-start; }
  .wa-msg.sent { justify-content: flex-end; }

  .wa-bubble {
    max-width: 85%;
    padding: 7px 10px 18px;
    border-radius: 8px;
    font-size: 12.5px;
    line-height: 1.5;
    position: relative;
    box-shadow: 0 1px 2px rgba(0,0,0,0.12);
  }
  .wa-msg.received .wa-bubble {
    background: #fff;
    color: #111;
    border-top-left-radius: 0;
  }
  .wa-msg.sent .wa-bubble {
    background: #D9FDD3;
    color: #111;
    border-top-right-radius: 0;
  }

  .wa-bubble-time {
    position: absolute;
    bottom: 4px;
    right: 8px;
    font-size: 10px;
    color: rgba(0,0,0,0.35);
    display: flex;
    align-items: center;
    gap: 2px;
  }
  .wa-ticks { color: #53BDEB; font-size: 11px; }

  .wa-menu-item {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    padding: 2px 0;
    font-size: 12.5px;
    color: #111;
  }
  .wa-menu-arrow { color: #075E54; font-size: 11px; margin-top: 2px; flex-shrink:0; }

  .wa-photo-bubble {
    background: #D9FDD3;
    border-radius: 8px;
    border-top-right-radius: 0;
    overflow: hidden;
    max-width: 85%;
    align-self: flex-end;
    box-shadow: 0 1px 2px rgba(0,0,0,0.12);
    position: relative;
  }
  .wa-photo-inner {
    background: #b2dfb0;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    min-width: 140px;
  }
  .wa-photo-inner .photo-icon { font-size: 28px; }
  .wa-photo-inner .photo-label { font-size: 11px; color: rgba(0,0,0,0.5); }
  .wa-photo-caption {
    padding: 4px 10px 16px;
    font-size: 11px;
    color: rgba(0,0,0,0.35);
    text-align: right;
  }

  .wa-result-bubble {
    background: #fff;
    border-radius: 8px;
    border-top-left-radius: 0;
    overflow: hidden;
    max-width: 85%;
    box-shadow: 0 1px 2px rgba(0,0,0,0.12);
  }
  .wa-result-inner {
    background: linear-gradient(135deg, #C9A84C22, #C9A84C11);
    padding: 20px 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    border-bottom: 1px solid rgba(201,168,76,0.2);
  }
  .wa-result-inner .result-icon { font-size: 28px; }
  .wa-result-inner .result-label { font-size: 11px; color: rgba(0,0,0,0.45); }
  .wa-result-caption {
    padding: 6px 10px 16px;
    font-size: 12px;
    color: #333;
  }
  .wa-result-time {
    position: absolute;
    bottom: 4px;
    right: 8px;
    font-size: 10px;
    color: rgba(0,0,0,0.3);
  }

  .wa-input-bar {
    background: #F0F2F5;
    padding: 7px 8px;
    display: flex;
    align-items: center;
    gap: 6px;
    border-top: 1px solid rgba(0,0,0,0.06);
  }
  .wa-input-field {
    flex: 1;
    background: #fff;
    border-radius: 22px;
    padding: 8px 14px;
    font-size: 13px;
    color: rgba(0,0,0,0.35);
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  }
  .wa-send-btn {
    width: 38px; height: 38px;
    background: #075E54;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    flex-shrink: 0;
  }

  /* FEATURES */
  .features-section {
    padding: 100px 40px;
    position: relative;
    z-index: 1;
  }
  .features-header { text-align: center; margin-bottom: 64px; }
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    max-width: 1100px;
    margin: 0 auto;
    background: rgba(201,168,76,0.12);
    border-radius: 20px;
    overflow: hidden;
  }
  .feature-card {
    background: var(--white);
    padding: 48px 36px;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
  }
  .feature-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }
  .feature-card:hover::before { transform: scaleX(1); }
  .feature-card:hover { background: #FFFBF2; }
  .feature-icon { font-size: 40px; margin-bottom: 20px; display: block; }
  .feature-title {
    font-family: var(--serif);
    font-size: 22px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 12px;
    line-height: 1.2;
  }
  .feature-desc { font-size: 14px; color: var(--ink-light); line-height: 1.7; }

  /* INDIA */
  .india-section {
    background: linear-gradient(135deg, var(--gold-dark) 0%, #6B4F10 100%);
    padding: 100px 40px;
    text-align: center;
    position: relative;
    z-index: 1;
    overflow: hidden;
  }
  .india-section::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 24px 24px;
  }
  .india-section .section-h2 { color: var(--white); font-size: clamp(32px,5vw,56px); margin-bottom: 24px; }
  .india-section .section-h2 em { color: var(--gold-light); }
  .india-desc { font-size: 18px; color: rgba(255,255,255,0.75); max-width: 560px; margin: 0 auto 64px; line-height: 1.7; }
  .india-badges { display: flex; gap: 24px; justify-content: center; flex-wrap: wrap; }
  .india-badge {
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 12px;
    padding: 24px 32px;
    color: var(--white);
    text-align: center;
    min-width: 160px;
  }
  .india-badge-icon { font-size: 32px; margin-bottom: 8px; }
  .india-badge-label { font-size: 14px; font-weight: 600; opacity: 0.9; }

  /* TRUST */
  .trust-section {
    padding: 100px 40px;
    text-align: center;
    position: relative;
    z-index: 1;
    background: var(--white);
  }
  .trust-section .section-h2 { margin-bottom: 24px; }
  .trust-lines { max-width: 640px; margin: 0 auto 48px; }
  .trust-line { font-size: 18px; color: var(--ink-light); line-height: 1.9; padding: 6px 0; }
  .trust-line strong { color: var(--ink); font-weight: 600; }
  .trust-line em { font-family: var(--serif); font-style: italic; font-size: 20px; color: var(--gold-dark); }
  .trust-secret { font-family: var(--serif); font-size: 28px; font-weight: 600; color: var(--ink); font-style: italic; margin-bottom: 48px; }
  .trust-icons { display: flex; gap: 40px; justify-content: center; flex-wrap: wrap; }
  .trust-icon-item { display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .trust-icon-circle {
    width: 64px; height: 64px;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.25);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
  }
  .trust-icon-label { font-size: 13px; font-weight: 600; color: var(--ink-light); }

  /* PRICING */
  .pricing-section {
    padding: 100px 40px;
    background: var(--ink);
    position: relative;
    z-index: 1;
  }
  .pricing-section::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle, rgba(201,168,76,0.05) 1px, transparent 1px);
    background-size: 28px 28px;
  }
  .pricing-section .section-eyebrow { color: var(--gold-light); }
  .pricing-section .section-h2 { color: var(--white); }
  .pricing-section .section-h2 em { color: var(--gold-light); }
  .pricing-section .section-sub { color: rgba(255,255,255,0.5); }
  .pricing-header { text-align: center; margin-bottom: 16px; position: relative; }
  .pricing-trial-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(34,197,94,0.15);
    border: 1px solid rgba(34,197,94,0.3);
    border-radius: 100px;
    padding: 8px 20px;
    font-size: 13px;
    font-weight: 600;
    color: #4ade80;
    margin-bottom: 48px;
    position: relative;
  }
  .pricing-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    max-width: 1100px;
    margin: 0 auto;
    position: relative;
  }
  .price-card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(201,168,76,0.15);
    border-radius: 20px;
    padding: 36px 28px;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
  }
  .price-card:hover { background: rgba(255,255,255,0.07); border-color: rgba(201,168,76,0.35); transform: translateY(-4px); }
  .price-card.featured {
    background: linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05));
    border-color: var(--gold);
  }
  .price-card.featured::before {
    content: 'BEST SELLER';
    position: absolute;
    top: 16px; right: -28px;
    background: var(--gold);
    color: var(--ink);
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.1em;
    padding: 4px 40px;
    transform: rotate(45deg);
  }
  .price-plan { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); margin-bottom: 20px; }
  .price-original { font-size: 14px; color: rgba(255,255,255,0.3); text-decoration: line-through; margin-bottom: 4px; }
  .price-amount { font-family: var(--serif); font-size: 42px; font-weight: 600; color: var(--white); line-height: 1; margin-bottom: 4px; }
  .price-period { font-size: 14px; color: rgba(255,255,255,0.4); }
  .price-per-image { display: inline-block; background: rgba(34,197,94,0.15); color: #4ade80; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 100px; margin: 12px 0 24px; }
  .price-features { list-style: none; margin-bottom: 32px; }
  .price-features li { display: flex; align-items: center; gap: 10px; font-size: 13px; color: rgba(255,255,255,0.65); padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
  .price-features li:last-child { border-bottom: none; }
  .price-features li::before { content: '✓'; color: var(--gold); font-weight: 700; flex-shrink: 0; }
  .price-btn { width: 100%; padding: 14px; border-radius: 10px; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.25s; border: none; letter-spacing: 0.02em; }
  .price-btn-outline { background: transparent; border: 1.5px solid rgba(201,168,76,0.4); color: var(--gold-light); }
  .price-btn-outline:hover { background: rgba(201,168,76,0.1); border-color: var(--gold); }
  .price-btn-solid { background: var(--gold); color: var(--ink); }
  .price-btn-solid:hover { background: var(--gold-light); transform: translateY(-1px); }

  /* FAQ */
  .faq-section { padding: 100px 40px; position: relative; z-index: 1; }
  .faq-inner { max-width: 720px; margin: 0 auto; }
  .faq-header { text-align: center; margin-bottom: 64px; }
  .faq-item { border-bottom: 1px solid rgba(201,168,76,0.2); }
  .faq-question { width: 100%; background: none; border: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; padding: 24px 0; text-align: left; gap: 16px; }
  .faq-q-text { font-family: var(--serif); font-size: 20px; font-weight: 600; color: var(--ink); line-height: 1.3; }
  .faq-icon { font-size: 20px; color: var(--gold); flex-shrink: 0; transition: transform 0.3s; font-weight: 300; }
  .faq-icon.open { transform: rotate(45deg); }
  .faq-answer { overflow: hidden; transition: max-height 0.4s ease, padding 0.3s ease; max-height: 0; padding-bottom: 0; }
  .faq-answer.open { max-height: 300px; padding-bottom: 24px; }
  .faq-a-text { font-size: 15px; color: var(--ink-light); line-height: 1.8; }

  /* CTA */
  .cta-section {
    padding: 120px 40px;
    text-align: center;
    background: var(--gold);
    position: relative;
    z-index: 1;
  }
  .cta-section .section-h2 {
    font-size: clamp(40px, 6vw, 72px);
    margin-bottom: 20px;
    color: var(--ink);
  }
  .cta-section .section-h2 em { color: var(--ink); font-style: italic; }
  .cta-section p { font-size: 18px; color: rgba(26,18,9,0.7); margin-bottom: 48px; line-height: 1.6; }
  .cta-section .btn-cta-dark {
    background: var(--ink);
    color: var(--white);
    padding: 18px 48px;
    border-radius: 8px;
    font-size: 18px;
    font-weight: 700;
    border: none;
    cursor: pointer;
    transition: all 0.25s;
    letter-spacing: 0.02em;
  }
  .cta-section .btn-cta-dark:hover { background: #2d1f08; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.25); }
  .cta-section .cta-note { font-size: 13px; color: rgba(26,18,9,0.5); margin-top: 16px; margin-bottom: 0; }

  /* FOOTER */
  .footer { background: var(--ink); color: rgba(255,255,255,0.5); padding: 60px 40px 40px; position: relative; z-index: 1; }
  .footer-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 48px; flex-wrap: wrap; gap: 40px; }
  .footer-logo { font-family: var(--serif); font-size: 32px; font-weight: 600; color: var(--gold-light); }
  .footer-tagline { font-size: 14px; color: rgba(255,255,255,0.35); margin-top: 8px; font-style: italic; font-family: var(--serif); }
  .footer-links { display: flex; gap: 48px; flex-wrap: wrap; }
  .footer-col h4 { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 16px; }
  .footer-col a { display: block; font-size: 14px; color: rgba(255,255,255,0.5); text-decoration: none; padding: 4px 0; transition: color 0.2s; }
  .footer-col a:hover { color: var(--gold-light); }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.08); padding-top: 32px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; font-size: 13px; }
  .footer-made { display: flex; align-items: center; gap: 8px; }

  /* WA FLOAT */
  .wa-float {
    position: fixed;
    bottom: 32px; right: 32px;
    width: 60px; height: 60px;
    background: var(--whatsapp);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    box-shadow: 0 4px 20px rgba(37,211,102,0.4);
    cursor: pointer;
    z-index: 200;
    transition: all 0.3s;
    text-decoration: none;
    animation: waPulse 3s ease infinite;
  }
  .wa-float:hover { transform: scale(1.1); box-shadow: 0 8px 32px rgba(37,211,102,0.5); }
  .wa-tooltip {
    position: absolute;
    right: 72px;
    background: var(--ink);
    color: var(--white);
    font-size: 13px;
    font-weight: 500;
    padding: 8px 14px;
    border-radius: 8px;
    white-space: nowrap;
    opacity: 0;
    transform: translateX(8px);
    transition: all 0.3s;
    pointer-events: none;
  }
  .wa-float:hover .wa-tooltip { opacity: 1; transform: translateX(0); }

  /* MODAL */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(26,18,9,0.8);
    backdrop-filter: blur(8px);
    z-index: 300;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.3s ease;
  }
  .modal { background: var(--cream); border-radius: 24px; padding: 48px; max-width: 480px; width: 100%; position: relative; animation: slideUp 0.4s ease; }
  .modal-close { position: absolute; top: 20px; right: 20px; background: none; border: none; font-size: 24px; cursor: pointer; color: var(--ink-faint); line-height: 1; }
  .modal-close:hover { color: var(--ink); }
  .modal h3 { font-family: var(--serif); font-size: 32px; font-weight: 600; color: var(--ink); margin-bottom: 8px; }
  .modal p { font-size: 15px; color: var(--ink-light); margin-bottom: 32px; line-height: 1.6; }
  .form-field { margin-bottom: 16px; }
  .form-field label { display: block; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-light); margin-bottom: 8px; }
  .form-field input, .form-field select { width: 100%; padding: 14px 16px; border: 1.5px solid rgba(201,168,76,0.25); border-radius: 10px; background: var(--white); font-size: 15px; color: var(--ink); font-family: var(--sans); outline: none; transition: border-color 0.2s; }
  .form-field input:focus, .form-field select:focus { border-color: var(--gold); }
  .form-submit { width: 100%; margin-top: 8px; }
  .modal-success { text-align: center; padding: 20px 0; }
  .modal-success .success-icon { font-size: 64px; margin-bottom: 16px; }
  .modal-success h3 { font-family: var(--serif); font-size: 28px; color: var(--ink); margin-bottom: 12px; }
  .modal-success p { font-size: 15px; color: var(--ink-light); margin-bottom: 0; }

  /* ANIMATIONS */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(0.8); } }
  @keyframes waPulse { 0%, 100% { box-shadow: 0 4px 20px rgba(37,211,102,0.4); } 50% { box-shadow: 0 4px 32px rgba(37,211,102,0.7); } }

  .reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  /* MOBILE */
  @media (max-width: 768px) {
    .nav { padding: 16px 20px; }
    .nav.scrolled { padding: 12px 20px; }
    .nav-links, .nav-cta { display: none; }
    .nav-mobile-btn { display: block; }
    .hero { padding: 100px 20px 60px; }
    .steps-grid { grid-template-columns: 1fr; }
    .demo-inner { grid-template-columns: 1fr; gap: 48px; }
    .features-grid { grid-template-columns: 1fr; }
    .pricing-grid { grid-template-columns: 1fr; }
    .footer-top { flex-direction: column; }
    .footer-links { gap: 32px; }
    .footer-bottom { flex-direction: column; text-align: center; }
    .strip-inner { gap: 20px; }
    .india-badges { gap: 16px; }
    .trust-icons { gap: 24px; }
    .maggi-section, .features-section, .trust-section, .faq-section, .cta-section { padding: 70px 20px; }
    .demo-section, .india-section, .pricing-section { padding: 70px 20px; }
    .modal { padding: 32px 24px; }
  }
`;

const features = [
  { icon: "💎", title: "Model Placement", desc: "Put your Polki, Kundan, Meenakari, Jadau or Temple jewelry on beautiful AI Indian models. Professional photoshoot quality in 60 seconds." },
  { icon: "📸", title: "Catalogue Images", desc: "Clean white background. Studio lighting. E-commerce ready images for your website, Instagram, or print catalogue. Zero editing needed." },
  { icon: "💍", title: "Gemstone Colour Change", desc: "Ruby to Sapphire. Emerald to Yellow Sapphire. Any stone, any colour. Show every variation without reshooting. Done in under a minute." },
  { icon: "📱", title: "Social Media Campaigns", desc: "Diwali posts. Dhanteras offers. Wedding season promotions. Festive content ready before the season starts. No designer needed." },
  { icon: "💰", title: "Diamond & Gold Rates", desc: "Enter carat, colour, clarity, cut — get instant market-rate pricing guidance. Plus live IBJA gold and silver rates for your city every morning." },
  { icon: "⚡", title: "Bulk Generation", desc: "Need 30 catalogue images at once? Upload once. Kiara generates all variations while you have chai. No extra cost, no extra effort." }
];

const pricing = [
  { plan: "Starter", original: "₹7,500", amount: "₹5,999", perImage: "₹99.98 / image", features: ["60 Image Generations", "1 User", "All 6 features", "WhatsApp support"], featured: false },
  { plan: "Growth", original: "₹11,000", amount: "₹8,999", perImage: "₹89.99 / image", features: ["100 Image Generations", "2 Users", "All 6 features", "WhatsApp support"], featured: false },
  { plan: "Studio", original: "₹17,000", amount: "₹13,999", perImage: "₹55.99 / image", features: ["250 Image Generations", "3 Users", "All 6 features", "Priority support", "Bulk generation"], featured: true },
  { plan: "Enterprise", original: "₹21,000", amount: "₹16,999", perImage: "₹33.99 / image", features: ["500 Image Generations", "5 Users", "All 6 features", "Dedicated support", "Bulk generation", "Custom templates"], featured: false }
];

const faqs = [
  { q: "Kiara kaise kaam karti hai?", a: "Bahut simple hai. WhatsApp pe 'Hi' bhejiye. Kiara aapko ek menu degi. Aap kya banana chahte hain woh choose kariye. Apni jewelry ki photo bhejiye. 60 seconds mein aapka image taiyaar. Koi prompt nahi. Koi technical knowledge nahi." },
  { q: "Kya mujhe kuch seekhna padega?", a: "Bilkul nahi. Agar aap WhatsApp use karte hain, aap Kiara use kar sakte hain. No prompts. No buttons to learn. No app to download. If you can use WhatsApp, you can use Kiara." },
  { q: "Kya free trial hai?", a: "Haan! Pehle 15 images bilkul free hain. Agar aapko pasand nahi aaya, poora paisa wapas — no questions asked. 7 din ke andar refund guaranteed." },
  { q: "Konsi jewelry ke liye best hai?", a: "Polki, Kundan, Meenakari, Jadau, Temple, Diamond, Gold, Silver — sab ke liye kaam karti hai. Most jewelry AI tools are built for western jewelry. Kiara is built specifically for Indian jewelry." },
  { q: "Meri designs safe hain?", a: "100%. We never save your jewelry photos. We never share them with anyone. We never sell them. What you send on WhatsApp stays between you and Kiara. Not even we can see your designs after processing." }
];

export default function KiaraLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", city: "" });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

    const timer = setTimeout(() => setShowModal(true), 25000);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.city) return;
    setSubmitted(true);
  };

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#" className="nav-logo">Kiara</a>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="mailto:hello@kiara.ai">Contact</a></li>
        </ul>
        <button className="nav-cta" onClick={() => setShowModal(true)}>Start Free — 15 Images</button>
        <button className="nav-mobile-btn">☰</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            WhatsApp AI for Indian Jewelers
          </div>
          <h1 className="hero-h1">Stop spending <em>lakhs</em><br />on shoots.</h1>
          <p className="hero-tagline">One photo. One minute. One catalog.</p>
          <p className="hero-sub">
            Send your jewelry on WhatsApp. Get studio-quality images in 60 seconds.
            No studio. No editor. No learning curve.
          </p>
          <p className="hero-maggi">
            <strong>&ldquo;If Maggi can be made in 2 minutes,</strong> your catalog can be ready in 1.&rdquo;
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => setShowModal(true)}>Start Free — 15 Images</button>
            <a href="#features" className="btn-secondary">See How It Works ↓</a>
          </div>
          <div className="hero-trust">
            {["No credit card required", "15 images free", "Full refund if not satisfied"].map(t => (
              <div className="trust-item" key={t}>
                <div className="trust-check">✓</div>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div className="strip">
        <div className="strip-inner">
          {["Mumbai", "Surat", "Jaipur", "Delhi", "Hyderabad", "Chennai"].map((city, i) => (
            <div className="strip-item" key={city}>
              {i > 0 && <div className="strip-dot" />}
              <span>{city}</span>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="maggi-section reveal" id="features">
        <p className="section-eyebrow">How It Works</p>
        <h2 className="section-h2">Simple as <em>sending a photo</em></h2>
        <p className="section-sub">If you can use WhatsApp, you can use Kiara. No prompts to write. No buttons to learn. No app to download.</p>
        <div className="steps-grid">
          {[
            { num: "01", icon: "📱", title: "Sign Up & Get Access", desc: "Create your account, choose a plan, and we connect you to Kiara on WhatsApp instantly." },
            { num: "02", icon: "📤", title: "Send Your Jewelry Photo", desc: "Just send your jewelry image on WhatsApp. Kiara asks what you want to create. You pick from a simple menu." },
            { num: "03", icon: "✨", title: "Receive Studio Quality", desc: "60 seconds later — a professional, catalog-ready image lands in your WhatsApp. That&apos;s it." }
          ].map(step => (
            <div className="step-card" key={step.num}>
              <div className="step-num">{step.num}</div>
              <div className="step-icon">{step.icon}</div>
              <div className="step-title">{step.title}</div>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHATSAPP DEMO */}
      <section className="demo-section reveal">
        <div className="demo-inner">
          <div className="demo-text">
            <p className="section-eyebrow">See It In Action</p>
            <h2 className="section-h2">See exactly how <em>simple it is</em></h2>
            <p>This is your entire workflow. Just this.</p>
            <p>No complex software. No editing apps. No design knowledge. Send your jewelry photo. Kiara does the rest.</p>
            <p className="hindi-note">Hindi mein baat kar sakte hain. English mein bhi. Kiara dono samajhti hai.</p>
            <button className="btn-primary" onClick={() => setShowModal(true)}>Try Free Now</button>
          </div>

          <div className="wa-phone-wrap">
            <div className="wa-phone">
              <div className="wa-status-bar">
                <span>9:41</span>
                <div className="wa-status-icons"><span>●●●</span><span>WiFi</span><span>🔋</span></div>
              </div>
              <div className="wa-header">
                <span className="wa-back">‹</span>
                <div className="wa-avatar">K</div>
                <div className="wa-contact-info">
                  <div className="wa-contact-name">Kiara</div>
                  <div className="wa-contact-status">bot · online</div>
                </div>
                <div className="wa-header-icons"><span>📹</span><span>📞</span><span>⋮</span></div>
              </div>
              <div className="wa-chat-bg">
                <div className="wa-date-chip"><span>Today</span></div>

                <div className="wa-msg received">
                  <div className="wa-bubble">
                    Namaste! 🙏 Main Kiara hoon.<br />Aap kya banana chahte hain?
                    <br /><br />
                    {[
                      "Model par jewelry dikhao",
                      "Catalogue image banao",
                      "Gemstone colour badlo",
                      "Social media post banao",
                      "Diamond rate pata karo",
                      "Aaj ka gold/silver rate"
                    ].map(item => (
                      <div className="wa-menu-item" key={item}>
                        <span className="wa-menu-arrow">→</span>
                        <span>{item}</span>
                      </div>
                    ))}
                    <div className="wa-bubble-time">11:11 AM</div>
                  </div>
                </div>

                <div className="wa-msg sent">
                  <div className="wa-bubble">
                    Model par jewelry dikhao
                    <div className="wa-bubble-time">11:11 AM <span className="wa-ticks">✓✓</span></div>
                  </div>
                </div>

                <div className="wa-msg received">
                  <div className="wa-bubble">
                    Bilkul! Apni jewelry ki photo bhejiye 📸
                    <div className="wa-bubble-time">11:11 AM</div>
                  </div>
                </div>

                <div className="wa-msg sent">
                  <div className="wa-photo-bubble">
                    <div className="wa-photo-inner">
                      <span className="photo-icon">📷</span>
                      <span className="photo-label">jewelry photo</span>
                    </div>
                    <div className="wa-photo-caption">11:12 AM <span className="wa-ticks">✓✓</span></div>
                  </div>
                </div>

                <div className="wa-msg received">
                  <div className="wa-result-bubble" style={{position:"relative"}}>
                    <div className="wa-result-inner">
                      <span className="result-icon">🖼️</span>
                      <span className="result-label">model-shoot.jpg</span>
                    </div>
                    <div className="wa-result-caption">✨ Taiyaar hai! Studio quality image ready.</div>
                    <div className="wa-result-time">11:13 AM</div>
                  </div>
                </div>
              </div>
              <div className="wa-input-bar">
                <div className="wa-input-field">
                  <span>😊</span>
                  <span style={{flex:1,color:"rgba(0,0,0,0.3)"}}>Message</span>
                  <span>📎</span>
                  <span>📷</span>
                </div>
                <div className="wa-send-btn">🎤</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section reveal">
        <div className="features-header">
          <p className="section-eyebrow">6 Powerful Features</p>
          <h2 className="section-h2">Everything your jewelry<br />business <em>needs</em></h2>
          <p className="section-sub">All on WhatsApp. No extra apps. No technical knowledge required.</p>
        </div>
        <div className="features-grid">
          {features.map(f => (
            <div className="feature-card" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <div className="feature-title">{f.title}</div>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INDIA */}
      <section className="india-section reveal">
        <p className="section-eyebrow" style={{color:"rgba(255,255,255,0.5)"}}>Built Different</p>
        <h2 className="section-h2">Built for <em>Polki. Kundan.</em><br />Meenakari. Jadau. Temple.</h2>
        <p className="india-desc">Most jewelry AI tools are built for western jewelry. Kiara is built specifically for Indian jewelry — the kind your customers actually buy.</p>
        <div className="india-badges">
          {[
            { icon: "🇮🇳", label: "Made in India" },
            { icon: "💛", label: "Understands Indian Jewelry" },
            { icon: "💬", label: "Hindi & English" },
            { icon: "🔒", label: "Your Designs Stay Yours" }
          ].map(b => (
            <div className="india-badge" key={b.label}>
              <div className="india-badge-icon">{b.icon}</div>
              <div className="india-badge-label">{b.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST */}
      <section className="trust-section reveal">
        <p className="section-eyebrow">100% Secure</p>
        <h2 className="section-h2">Your designs stay <em>yours.</em><br />Always.</h2>
        <div className="trust-lines">
          <p className="trust-line"><strong>We never save</strong> your jewelry photos.</p>
          <p className="trust-line"><strong>We never share</strong> them with anyone.</p>
          <p className="trust-line"><strong>We never sell</strong> them.</p>
          <p className="trust-line">What you send on WhatsApp stays <em>between you and Kiara.</em></p>
          <p className="trust-line">No one — <strong>not even us</strong> — can see your designs.</p>
        </div>
        <p className="trust-secret">Your secret designs stay secret.</p>
        <div className="trust-icons">
          {[{ icon: "🔒", label: "Never stored" }, { icon: "🚫", label: "Never shared" }, { icon: "💯", label: "100% private" }].map(t => (
            <div className="trust-icon-item" key={t.label}>
              <div className="trust-icon-circle">{t.icon}</div>
              <span className="trust-icon-label">{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section reveal" id="pricing">
        <div style={{position:"relative",zIndex:1}}>
          <div className="pricing-header">
            <p className="section-eyebrow">Simple Pricing</p>
            <h2 className="section-h2">Honest prices.<br /><em>No surprises.</em></h2>
            <p className="section-sub">Try 15 images free. Not satisfied? Full refund. No questions asked.</p>
            <div className="pricing-trial-badge">✓ 15-image Risk Free Trial — Start today</div>
          </div>
          <div className="pricing-grid">
            {pricing.map(plan => (
              <div className={`price-card ${plan.featured ? "featured" : ""}`} key={plan.plan}>
                <div className="price-plan">{plan.plan}</div>
                <div className="price-original">{plan.original}</div>
                <div className="price-amount">{plan.amount}</div>
                <div className="price-period">/month</div>
                <div className="price-per-image">{plan.perImage}</div>
                <ul className="price-features">
                  {plan.features.map(f => <li key={f}>{f}</li>)}
                </ul>
                <button className={`price-btn ${plan.featured ? "price-btn-solid" : "price-btn-outline"}`} onClick={() => setShowModal(true)}>
                  Start Free Trial
                </button>
              </div>
            ))}
          </div>
          <p style={{textAlign:"center",color:"rgba(255,255,255,0.25)",fontSize:"13px",marginTop:"32px",position:"relative",zIndex:1}}>
            *All plans include all 6 features. Annual billing available at 20% discount.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section reveal" id="faq">
        <div className="faq-inner">
          <div className="faq-header">
            <p className="section-eyebrow">FAQ</p>
            <h2 className="section-h2">Aapke sawaal.<br /><em>Hamare jawab.</em></h2>
          </div>
          {faqs.map((faq, i) => (
            <div className="faq-item" key={i}>
              <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span className="faq-q-text">{faq.q}</span>
                <span className={`faq-icon ${openFaq === i ? "open" : ""}`}>+</span>
              </button>
              <div className={`faq-answer ${openFaq === i ? "open" : ""}`}>
                <p className="faq-a-text">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta-section reveal">
        <p className="section-eyebrow" style={{color:"rgba(26,18,9,0.5)"}}>Get Started Today</p>
        <h2 className="section-h2"><em>Ek photo.</em> Ek minute.<br />Ek catalog.</h2>
        <p>Join 100+ Indian jewelers who stopped spending lakhs on shoots.</p>
        <button className="btn-cta-dark" onClick={() => setShowModal(true)}>Start Free — 15 Images</button>
        <p className="cta-note">No credit card required · Full refund guarantee</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <div className="footer-logo">Kiara</div>
            <div className="footer-tagline">One photo. One minute. One catalog.</div>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <a href="mailto:hello@kiara.ai">Contact</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <a href="mailto:hello@kiara.ai">hello@kiara.ai</a>
              <a href="#">WhatsApp</a>
              <a href="#">Instagram</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-made">Made with 💛 in India 🇮🇳</div>
          <div>© 2026 Kiara. All rights reserved.</div>
        </div>
      </footer>

      {/* WA FLOAT */}
      <a href="https://wa.me/919999999999?text=Hi%20Kiara!%20I'd%20like%20to%20start%20my%20free%20trial." className="wa-float" target="_blank" rel="noopener noreferrer">
        💬
        <span className="wa-tooltip">Chat with Kiara</span>
      </a>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            {submitted ? (
              <div className="modal-success">
                <div className="success-icon">🎉</div>
                <h3>Shukriya, {form.name}!</h3>
                <p>We&apos;ll connect you to Kiara on WhatsApp within 24 hours. Your 15 free images are waiting.</p>
              </div>
            ) : (
              <>
                <h3>Start Free Today</h3>
                <p>15 images free. No credit card. Full refund if not satisfied.</p>
                <form onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label>Your Name</label>
                    <input type="text" placeholder="Ramesh Mehta" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                  </div>
                  <div className="form-field">
                    <label>WhatsApp Number</label>
                    <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
                  </div>
                  <div className="form-field">
                    <label>Your City</label>
                    <select value={form.city} onChange={e => setForm({...form, city: e.target.value})} required>
                      <option value="">Select your city</option>
                      {["Mumbai","Surat","Jaipur","Delhi","Hyderabad","Chennai","Kolkata","Ahmedabad","Other"].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" className="btn-primary form-submit">Get My 15 Free Images →</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
