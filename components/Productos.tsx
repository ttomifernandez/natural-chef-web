"use client";

import Image from "next/image";
import { Check } from "lucide-react";

const WA_LINK_BASE = "https://wa.me/5493515929043?text=Hola%20Natural%20Chef!%20Me%20interesa%20consultar%20sobre%20";

const productos = [
  { id: "viandas", title: "Viandas", subtitle: "Cocina casera a escala profesional", desc: "Platos elaborados con materia prima de primera, listos para consumir. Ideales para empresas, instituciones y servicios de catering.", image: "/viandas.jpg", imageAlt: "Viandas premium Natural Chef", color: "from-green-600 to-green-800", badge: "bg-green-100 text-green-800", features: ["Elaboración diaria con ingredientes frescos", "Variedad de menús rotativos", "Porciones personalizadas", "Delivery en Alta Gracia y alrededores"], cta: "viandas" },
  { id: "ultracongelados", title: "Ultracongelados", subtitle: "Tecnología que preserva la calidad", desc: "Sistema de ultracongelación que bloquea el sabor, nutrientes y textura en su punto óptimo. Stock permanente para tu negocio.", image: "/ultracongelados.jpg", imageAlt: "Ultracongelados Natural Chef", color: "from-orange-500 to-orange-700", badge: "bg-orange-100 text-orange-800", features: ["Ultracongelación IQF", "Vida útil extendida sin conservantes", "Stock permanente disponible", "Cadena de frío garantizada"], cta: "ultracongelados" },
  { id: "insumos", title: "Insumos para Restaurantes", subtitle: "El abastecimiento que tu cocina necesita", desc: "Abastecemos a restaurantes, hoteles y negocios gastronómicos con los mejores insumos del mercado.", image: "/insumos.jpg", imageAlt: "Insumos gastronómicos Natural Chef", color: "from-green-700 to-green-900", badge: "bg-green-100 text-green-800", features: ["Materias primas premium seleccionadas", "Entregas programadas", "Precios mayoristas", "Asesoramiento incluido"], cta: "insumos%20para%20restaurantes" },
];

export default function Productos() {
  return (
    <section id="productos" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-orange-600 font-semibold text-sm tracking-wider uppercase mb-3">Catálogo</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">Tres líneas, una sola <span className="text-green-700">filosofía de calidad</span></h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Cada producto que sale de Natural Chef pasa por un control estricto de calidad, desde la selección de ingredientes hasta la entrega.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {productos.map((p) => (
            <article key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
              <div className="relative h-52 overflow-hidden">
                <Image src={p.image} alt={p.imageAlt} fill className="object-cover transition-transform duration-500 hover:scale-105" sizes="(max-width: 1024px) 100vw, 33vw" />
                <div className={`absolute inset-0 bg-gradient-to-t ${p.color} opacity-60`} />
                <div className="absolute bottom-4 left-4">
                  <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${p.badge}`}>{p.subtitle}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{p.desc}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <Check size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={`${WA_LINK_BASE}${p.cta}`} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 active:scale-95 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-all w-full">
                  Consultar {p.title}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
