"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const WA_LINK = "https://wa.me/5493515929043?text=Hola%20Natural%20Chef!%20Me%20interesa%20conocer%20sus%20productos.";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t); }, []);
  const scrollToProductos = () => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-dvh flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/hero.jpg" alt="Cocina profesional Natural Chef" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-br from-green-950/90 via-green-900/80 to-green-950/70" />
      </div>
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        <div className={`inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 text-orange-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
          Alta Gracia, Córdoba · Gastronomía Profesional
        </div>
        <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          Gastronomía de élite,{" "}<span className="text-orange-400">directo a tu negocio</span>
        </h1>
        <p className={`text-lg sm:text-xl text-green-100 max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          Viandas premium, ultracongelados con tecnología de punta e insumos selectos para restaurantes. Calidad sin compromiso, con infraestructura empresarial.
        </p>
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold px-8 py-4 rounded-full text-base transition-all shadow-lg shadow-orange-500/30 w-full sm:w-auto justify-center">
            Hablar con Tomas
          </a>
          <button onClick={scrollToProductos} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/30 font-semibold px-8 py-4 rounded-full text-base transition-all w-full sm:w-auto justify-center">
            Ver catálogo
          </button>
        </div>
        <div className={`mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto transition-all duration-700 delay-500 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {[{value: "3", label: "Líneas de producto"},{value: "Alta Gracia", label: "Base operativa"},{value: "100%", label: "Materia prima selecta"}].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-orange-400">{s.value}</div>
              <div className="text-xs sm:text-sm text-green-300 mt-0.5 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
