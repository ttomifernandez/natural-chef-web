import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Productos from "@/components/Productos";
import SobreNosotros from "@/components/SobreNosotros";
import Testimonios from "@/components/Testimonios";
import FAQ from "@/components/FAQ";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import Carrito from "@/components/Carrito";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Productos />
        <SobreNosotros />
        <Testimonios />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFAB />
      <Carrito />
    </>
  );
}
