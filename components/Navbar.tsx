"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX, FiPhone, FiMail, FiInstagram } from "react-icons/fi";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Quote", href: "/quote" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-950/10">
            Metric
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Premium Furniture</p>
            <p className="font-semibold text-slate-950">Metric Sofas</p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 transition hover:text-sky-600">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="tel:+447448352971" className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700">
            <FiPhone /> Call Now
          </a>
          <a href="https://wa.me/447448352971" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:border-sky-500 hover:text-sky-600">
            WhatsApp
          </a>
        </div>
        <button className="inline-flex items-center rounded-full border border-slate-200 bg-white p-3 text-slate-700 transition hover:border-slate-300 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-base font-medium text-slate-700" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <a href="tel:+447448352971" className="rounded-full bg-sky-600 px-4 py-3 text-center text-sm font-semibold text-white">Call Now</a>
            <a href="https://wa.me/447448352971" target="_blank" rel="noreferrer" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-950">WhatsApp</a>
          </div>
          <div className="mt-4 flex items-center gap-3 text-slate-500 text-sm">
            <FiMail /> <span>Metricsofas@gmail.com</span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-slate-500 text-sm">
            <FiInstagram /> <span>@metric.sofas</span>
          </div>
        </div>
      ) : null}
    </header>
  );
}
