import { Leaf, Zap, Building2 } from "lucide-react";

const diferenciadores = [
  { icon: Leaf, title: "Calidad de materia prima", desc: "Seleccionamos proveedores con estándares rigurosos. Solo ingresa a nuestra cocina lo que nosotros mismos elegiríamos comer.", color: "text-green-600 bg-green-50" },
  { icon: Zap, title: "Tecnología ultracongelados", desc: "Sistema IQF que garantiza que cada producto llegue con la misma calidad que recién elaborado.", color: "text-orange-500 bg-orange-50" },
  { icon: Building2, title: "Infraestructura empresarial", desc: "Instalaciones industriales: cámaras de frío, cocinas y logística para escala comercial.", color: "text-green-700 bg-green-50" },
];

export default function SobreNosotros() {
  return (
    <section id="nosotros" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden bg-green-950 aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-green-950" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="mb-6 opacity-60">
                  <circle cx="40" cy="40" r="40" fill="#f97316" fillOpacity="0.2" />
                  <path d="M40 18C31 18 24 25 24 34c0 5.5 2.7 10.4 6.8 13.4V58h18.4V47.4C53.3 44.4 56 39.5 56 34c0-9-7-16-16-16z" fill="#f97316" fillOpacity="0.8" />
                </svg>
                <h3 className="text-white text-2xl font-bold mb-2">Natural Chef</h3>
                <p className="text-green-300 text-sm">Alta Gracia, Córdoba</p>
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-green-950 to-transparent pt-16 p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[{v: "100%", l: "Materia prima"},{v: "IQF", l: "Tecnología"},{v: "A.G.", l: "Alta Gracia"}].map((s) => (
                    <div key={s.l}>
                      <div className="text-xl font-extrabold text-orange-400">{s.v}</div>
                      <div className="text-xs text-green-300 mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg rotate-3">
              ✓ Desde Alta Gracia para el mundo
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="inline-block text-orange-600 font-semibold text-sm tracking-wider uppercase mb-3">Sobre nosotros</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">Somos Natural Chef</h2>
            <p className="text-gray-600 text-base leading-relaxed mb-4">Nacemos de la pasión por la gastronomía y el compromiso con la calidad. Con base en Alta Gracia, Córdoba, combinamos tecnología de punta en ultracongelación con materia prima seleccionada para ofrecer una propuesta gastronómica de nivel empresarial.</p>
            <p className="text-gray-600 text-base leading-relaxed mb-10">Nuestro enfoque es simple: cada cliente merece recibir lo mejor, sin excusas. Construimos relaciones de largo plazo con empresas, restaurantes e instituciones que valoran la consistencia y la excelencia.</p>
            <div className="space-y-5">
              {diferenciadores.map((d) => (
                <div key={d.title} className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-xl flex-shrink-0 ${d.color}`}><d.icon size={20} /></div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">{d.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
