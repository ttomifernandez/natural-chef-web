"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const preguntas = [
  { q: "¿En qué zona realizan entregas?", a: "Principalmente en Alta Gracia y localidades cercanas de Córdoba. Para zonas más alejadas, coordinamos según volumen y frecuencia. Consultanos por WhatsApp para una respuesta rápida." },
  { q: "¿Cuál es el pedido mínimo para comenzar?", a: "Adaptamos el pedido mínimo según tipo de producto y cliente. Para viandas trabajamos desde volúmenes accesibles. Para insumos y ultracongelados, tenemos opciones para negocios pequeños y grandes operaciones." },
  { q: "¿Cómo funciona el sistema de ultracongelados?", a: "Usamos tecnología IQF (Individual Quick Freezing) que congela cada porción de forma individual a temperaturas muy bajas en segundos. Esto preserva textura, sabor y nutrientes superior a la congelación tradicional." },
  { q: "¿Ofrecen menús personalizados para empresas?", a: "Sí. Trabajamos con empresas para diseñar un plan de viandas adaptado: cantidad de personas, frecuencia, restricciones alimentarias y preferencias. Contactanos para una propuesta a medida." },
  { q: "¿Tienen opciones para celíacos u otras necesidades especiales?", a: "Contamos con opciones sin TACC y para distintas necesidades alimentarias. Al consultar, indicanos los requerimientos del grupo y los consideramos en la elaboración." },
  { q: "¿Cómo hago mi primer pedido?", a: "Lo más sencillo es escribirnos por WhatsApp. Tomas los atiende directamente, sin intermediarios. En minutos podés tener información de precios, disponibilidad y coordinación de la primera entrega." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-orange-600 font-semibold text-sm tracking-wider uppercase mb-3">Preguntas frecuentes</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Todo lo que necesitás saber</h2>
        </div>
        <div className="space-y-3">
          {preguntas.map((p, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`bg-white rounded-xl border transition-all duration-200 ${isOpen ? "border-green-300 shadow-sm" : "border-gray-100 hover:border-gray-200"}`}>
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded={isOpen}>
                  <span className="font-semibold text-gray-900 text-sm sm:text-base leading-snug">{p.q}</span>
                  <ChevronDown size={20} className={`flex-shrink-0 text-green-600 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5"><p className="text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">{p.a}</p></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
