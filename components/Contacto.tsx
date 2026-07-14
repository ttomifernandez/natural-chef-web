"use client";

import { useState } from "react";
import { Send, MapPin, Phone, Clock } from "lucide-react";

const WA_LINK = "https://wa.me/5493515929043?text=Hola%20Natural%20Chef!%20Me%20interesa%20conocer%20sus%20productos.";

export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 800));
    const msg = encodeURIComponent(`Hola! Soy ${form.nombre} (${form.email}).\n\n${form.mensaje}`);
    window.open(`https://wa.me/5493515929043?text=${msg}`, "_blank");
    setStatus("sent");
    setForm({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-orange-600 font-semibold text-sm tracking-wider uppercase mb-3">Contacto</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">¿Listo para empezar?</h2>
          <p className="text-gray-600 text-base max-w-xl mx-auto">Escribinos por WhatsApp o completá el formulario. Tomas te responde personalmente.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-stone-50 rounded-2xl p-8">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
                </div>
                <p className="text-gray-900 font-bold text-lg mb-1">¡Mensaje enviado!</p>
                <p className="text-gray-600 text-sm">Te redirigimos a WhatsApp para que Tomas lo reciba directamente.</p>
                <button onClick={() => setStatus("idle")} className="mt-6 text-green-700 font-semibold text-sm underline">Enviar otro mensaje</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1.5">Nombre <span className="text-red-500">*</span></label>
                  <input id="nombre" name="nombre" type="text" required value={form.nombre} onChange={handleChange} placeholder="Tu nombre o empresa" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                  <input id="email" name="email" type="email" inputMode="email" required value={form.email} onChange={handleChange} placeholder="tu@email.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all" />
                </div>
                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-1.5">Mensaje <span className="text-red-500">*</span></label>
                  <textarea id="mensaje" name="mensaje" required rows={4} value={form.mensaje} onChange={handleChange} placeholder="Contanos qué necesitás..." className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none" />
                </div>
                <button type="submit" disabled={status === "sending"} className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-60 active:scale-95 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-all">
                  {status === "sending" ? "Enviando..." : <><Send size={16} />Enviar por WhatsApp</>}
                </button>
              </form>
            )}
          </div>
          <div className="flex flex-col gap-6">
            <div className="bg-green-950 text-white rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Información de contacto</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3"><div className="p-2 bg-orange-500/20 rounded-lg flex-shrink-0"><Phone size={18} className="text-orange-400" /></div><div><div className="text-sm text-green-300 mb-0.5">WhatsApp directo</div><a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="text-white font-semibold hover:text-orange-400">+54 9 351 592-9043 (Tomas)</a></div></div>
                <div className="flex items-start gap-3"><div className="p-2 bg-orange-500/20 rounded-lg flex-shrink-0"><MapPin size={18} className="text-orange-400" /></div><div><div className="text-sm text-green-300 mb-0.5">Ubicación</div><div className="text-white font-semibold">Alta Gracia, Córdoba, Argentina</div></div></div>
                <div className="flex items-start gap-3"><div className="p-2 bg-orange-500/20 rounded-lg flex-shrink-0"><Clock size={18} className="text-orange-400" /></div><div><div className="text-sm text-green-300 mb-0.5">Horario</div><div className="text-white font-semibold">Lunes a Sábado, 8:00 a 18:00 hs</div></div></div>
              </div>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1dbb56] text-white font-bold px-5 py-3 rounded-xl text-sm transition-all w-full">Abrir WhatsApp</a>
            </div>
            <div className="rounded-2xl overflow-hidden h-56">
              <iframe src="https://maps.google.com/maps?q=Alta+Gracia+C%C3%B3rdoba+Argentina&t=&z=13&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style={{border: 0}} loading="lazy" title="Mapa Alta Gracia" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
