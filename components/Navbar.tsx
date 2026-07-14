"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const WA_LINK = "https://wa.me/5493515929043?text=Hola%20Natural%20Chef!%20Me%20interesa%20conocer%20sus%20productos.";

const navLinks = [
  { label: "Productos", href: "#productos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-green-950/98 shadow-lg backdrop-blur-sm" : "bg-green-950"
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2" aria-label="Natural Chef - Inicio">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="18" fill="#f97316" />
            <path d="M18 8C14 8 11 11 11 15c0 2.5 1.2 4.7 3 6.1V26h8v-4.9c1.8-1.4 3-3.6 3-6.1C25 11 22 8 18 8z" fill="white" />
            <rect x="15" y="6" width="2" height="4" rx="1" fill="white" />
            <rect x="19" y="6" width="2" height="4" rx="1" fill="white" />
            <rect x="17" y="5" width="2" height="4" rx="1" fill="white" />
          </svg>
          <span className="text-white font-bold text-lg">Natural <span className="text-orange-400">Chef</span></span>
        </button>
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button onClick={() => handleNav(link.href)} className="text-green-100 hover:text-orange-400 px-3 py-2 text-sm font-medium transition-colors rounded-md hover:bg-green-900">
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
            WhatsApp
          </a>
          <button className="md:hidden text-white p-2 rounded-md hover:bg-green-900 transition-colors" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden bg-green-950 border-t border-green-900 px-4 pb-4 pt-2">
          <ul className="flex flex-col gap-1 mb-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button onClick={() => handleNav(link.href)} className="w-full text-left text-green-100 hover:text-orange-400 px-3 py-3 text-base font-medium transition-colors border-b border-green-900">
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-3 rounded-full transition-colors w-full">
            Contactar por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
