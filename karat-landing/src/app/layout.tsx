import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Karat – WhatsApp AI Assistant for Indian Jewelers",
  description:
    "Karat is your AI-powered WhatsApp assistant that helps Indian jewelers manage orders, answer customer queries, track inventory, and grow their business — all from WhatsApp.",
  keywords: ["jeweler", "WhatsApp AI", "jewelry business", "India", "gold", "inventory management"],
  openGraph: {
    title: "Karat – WhatsApp AI Assistant for Indian Jewelers",
    description: "Grow your jewelry business with AI on WhatsApp",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
