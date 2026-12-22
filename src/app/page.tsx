"use client";

import React from "react";
import Link from "next/link";

export default function SaaSHomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧺</span>
            <span className="font-bold text-xl text-slate-900">PressFlow</span>
            <span className="text-[11px] bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full">
              FOR LAUNDRY SHOPS
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 px-3 py-2"
            >
              Owner Login
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl shadow-xs transition"
            >
              Start 14-Day Free Trial
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 pt-16 pb-14 text-center space-y-6">
        <div className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3.5 py-1.5 rounded-full">
          🚀 Built for Steam Press, Laundry & Dry-Clean Shops in India
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight max-w-3xl mx-auto">
          Apni Laundry Shop Ko Banayein{" "}
          <span className="text-blue-600">Smart & Digital</span> — Sirf 2 Minute Mein
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Customers aapka QR code scan karke doorstep pickup book karenge, aapko seedha{" "}
          <strong>WhatsApp par order</strong> milega, aur aap apna daily revenue, udhaar (Unpaid)
          aur rate card ek hi dashboard se manage kar payenge.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/dashboard"
            className="px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm text-base transition"
          >
            Register Your Shop Free →
          </Link>
          <Link
            href="/s/pramodmagare"
            target="_blank"
            className="px-6 py-3.5 bg-white hover:bg-slate-100 text-slate-800 font-semibold rounded-xl border border-slate-300 text-base transition"
          >
            📱 View Live Customer Demo
          </Link>
        </div>
      </section>

      {/* 3-Step Workflow */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-8">
          Kaise Kaam Karta Hai? (3 Simple Steps)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 bg-blue-100 text-blue-700 font-bold rounded-xl flex items-center justify-center">
              1
            </div>
            <h3 className="font-bold text-lg text-slate-900">Shop QR Code Lagayein</h3>
            <p className="text-sm text-slate-600">
              Signup karte hi aapko apni shop ka unique link aur printable QR code milta hai.
              Counter aur society WhatsApp groups mein share karein.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 bg-green-100 text-green-700 font-bold rounded-xl flex items-center justify-center">
              2
            </div>
            <h3 className="font-bold text-lg text-slate-900">WhatsApp Par Direct Order</h3>
            <p className="text-sm text-slate-600">
              Customer apna service, quantity aur address bharta hai—order aapke dashboard mein
              save hota hai aur WhatsApp par alert aa jata hai.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 bg-amber-100 text-amber-700 font-bold rounded-xl flex items-center justify-center">
              3
            </div>
            <h3 className="font-bold text-lg text-slate-900">Final Bill & Payment Tracking</h3>
            <p className="text-sm text-slate-600">
              Kapde tolne ke baad final bill update karein, UPI/Cash payment track karein, aur 1
              click mein customer ko WhatsApp bill bhejein.
            </p>
          </div>
        </div>
      </section>

      {/* Simple SaaS Pricing */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-center space-y-5">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Simple & Affordable Pricing
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900">
            ₹299 <span className="text-base font-normal text-slate-500">/ month per shop</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Shuru ke 14 din bilkul free trial. Koi extra commission ya WhatsApp API charges nahi.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto text-left text-sm text-slate-700 pt-2">
            <div>✅ Unlimited Customer Pickup Orders</div>
            <div>✅ Custom Shop Rate Card Editor</div>
            <div>✅ Printable Shop QR Code (PNG)</div>
            <div>✅ 1-Click WhatsApp Bill & Alerts</div>
            <div>✅ Daily Revenue & Unpaid Tracking</div>
            <div>✅ 100% Private & Secure Shop Data</div>
          </div>

          <div className="pt-4">
            <Link
              href="/dashboard"
              className="inline-block px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-base transition"
            >
              Apni Shop Register Karein (14 Days Free)
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} PressFlow Laundry Management SaaS • Built for Local Businesses
      </footer>
    </div>
  );
}
