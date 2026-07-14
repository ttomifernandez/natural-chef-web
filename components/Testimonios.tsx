import { Star } from "lucide-react";

const testimonios = [
  { name: "Fernando G.", role: "Restaurante El Mesón, Alta Gracia", text: "Desde que trabajamos con Natural Chef, nuestra cocina redujo costos sin sacrificar calidad. Los ultracongelados son de primer nivel.", rating: 5, initial: "F", color: "bg-green-700" },
  { name: "María L.", role: "Gerenta RR.HH., Empresa constructora, Córdoba", text: "Las viandas llegan puntualmente todos los días y nuestro equipo las elige por sobre cualquier otra opción que probamos.", rating: 5, initial: "M", color: "bg-orange-500" },
  { name: "Luciano P.", role: "Chef Ejecutivo, Hotel Los Álamos", text: "Excelente variedad de insumos y siempre cumplen los tiempos de entrega. Muy profesionales en el trato y el asesoramiento.", rating: 5, initial: "L", color: "bg-green-800" },
];

export default function Testimonios() {
  return (
    <section id="testimonios" className="py-20 lg:py-28 bg-green-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-orange-400 font-semibold text-sm tracking-wider uppercase mb-3">Testimonios</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Lo que dicen nuestros clientes</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonios.map((t) => (
            <article key={t.name} className="bg-green-900/50 border border-green-800 rounded-2xl p-7 flex flex-col gap-5 hover:bg-green-900/70 transition-colors">
              <div className="flex gap-0.5">{Array.from({length: t.rating}).map((_,i) => <Star key={i} size={14} className="fill-orange-400 text-orange-400" />)}</div>
              <blockquote className="text-green-100 text-sm leading-relaxed flex-1">&ldquo;{t.text}&rdquo;</blockquote>
              <div className="flex items-center gap-3 pt-2 border-t border-green-800">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>{t.initial}</div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-green-400 text-xs">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
