import AboutStory from "@/components/AboutStory";
import FaqSection from "@/components/FaqSection";
import Favorites from "@/components/Favorites";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowToOrder from "@/components/HowToOrder";
import JsonLd from "@/components/JsonLd";
import MobileStickyCta from "@/components/MobileStickyCta";
import { OrderProvider } from "@/components/OrderProvider";

// Seção de depoimentos (src/components/Testimonials.tsx) oculta por enquanto:
// para reativar, importe o componente e renderize <Testimonials /> entre <HowToOrder /> e <FaqSection />,
// e devolva o link "Avaliações" (#avaliacoes) em NavLink.tsx e Footer.tsx.

export default function Home() {
  return (
    <OrderProvider>
      <JsonLd />
      <Header />
      <main id="conteudo-principal" className="relative flex-1 overflow-x-clip">
        <Hero />
        <Favorites />
        <AboutStory />
        <HowToOrder />
        <FaqSection />
      </main>
      <Footer />
      <MobileStickyCta />
    </OrderProvider>
  );
}
