const WA_LINK = "https://wa.me/5493515929043?text=Hola%20Natural%20Chef!%20Me%20interesa%20conocer%20sus%20productos.";
const navLinks = [{label: "Productos", href: "#productos"},{label: "Sobre Nosotros", href: "#nosotros"},{label: "Testimonios", href: "#testimonios"},{label: "FAQ", href: "#faq"},{label: "Contacto", href: "#contacto"}];

export default function Footer() {
  return (
    <footer className="bg-green-950 text-green-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="18" fill="#f97316" />
                <path d="M18 8C14 8 11 11 11 15c0 2.5 1.2 4.7 3 6.1V26h8v-4.9c1.8-1.4 3-3.6 3-6.1C25 11 22 8 18 8z" fill="white" />
                <rect x="15" y="6" width="2" height="4" rx="1" fill="white" />
                <rect x="19" y="6" width="2" height="4" rx="1" fill="white" />
                <rect x="17" y="5" width="2" height="4" rx="1" fill="white" />
              </svg>
              <span className="text-white font-bold text-lg">Natural <span className="text-orange-400">Chef</span></span>
            </div>
            <p className="text-sm leading-relaxed text-green-300 max-w-xs">Gastronomía premium de Alta Gracia para empresas, restaurantes e instituciones que exigen calidad y consistencia.</p>
            <div className="flex items-center gap-3 mt-5">
              <a href="https://instagram.com/naturalchef.ag" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-green-400 hover:text-orange-400 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
              </a>
              <a href="https://facebook.com/naturalchef" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-green-400 hover:text-orange-400 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
              </a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-green-400 hover:text-orange-400 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.116 1.528 5.844L0 24l6.334-1.501A11.949 11.949 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.792 9.792 0 01-4.988-1.364l-.358-.214-3.76.891.952-3.659-.234-.376A9.792 9.792 0 012.182 12c0-5.421 4.397-9.818 9.818-9.818 5.42 0 9.818 4.397 9.818 9.818 0 5.421-4.398 9.818-9.818 9.818z" /></svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Navegación</h3>
            <ul className="space-y-2.5">{navLinks.map((l) => <li key={l.href}><a href={l.href} className="text-green-300 hover:text-orange-400 text-sm transition-colors">{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contacto</h3>
            <ul className="space-y-2.5 text-sm text-green-300">
              <li><a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">+54 9 351 592-9043 (Tomas)</a></li>
              <li>Alta Gracia, Córdoba, Argentina</li>
              <li>Lunes a Sábado · 8:00–18:00 hs</li>
            </ul>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors">Consultar ahora</a>
          </div>
        </div>
        <div className="border-t border-green-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-green-500">
          <span>© 2026 Natural Chef · Todos los derechos reservados</span>
          <span>Alta Gracia, Córdoba, Argentina</span>
        </div>
      </div>
    </footer>
  );
}
