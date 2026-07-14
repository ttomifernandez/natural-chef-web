import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natural Chef | Viandas, Ultracongelados e Insumos para Restaurantes en Alta Gracia",
  description: "Natural Chef ofrece viandas premium, ultracongelados de alta calidad e insumos para restaurantes en Alta Gracia, Córdoba. Materia prima selecta, tecnología de punta y servicio empresarial.",
  keywords: ["viandas Alta Gracia", "ultracongelados Córdoba", "insumos gastronomía", "catering empresarial", "viandas para empresas", "distribuidor gastronómico Alta Gracia"],
  openGraph: {
    title: "Natural Chef | Gastronomía Premium en Alta Gracia",
    description: "Viandas, ultracongelados e insumos para restaurantes. Calidad sin compromiso.",
    siteName: "Natural Chef",
    locale: "es_AR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
