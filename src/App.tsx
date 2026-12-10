import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroVideo } from './components/HeroVideo';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SpacesSection } from './components/SpacesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { MomentsSection } from './components/MomentsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppModal } from './components/WhatsAppModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetService, setPresetService] = useState<string | undefined>(undefined);

  const handleOpenWhatsApp = (serviceName?: string) => {
    setPresetService(serviceName);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#1B0421] text-white">
        {/* Discreet scroll-activated navigation bar (never covers initial hero fold) */}
        <Navbar onOpenWhatsApp={handleOpenWhatsApp} />

        <main>
          {/* 1. First Fold: Full-bleed autoplaying video with ZERO zoom */}
          <HeroVideo />

          {/* 2. 4-Card Trust Highlights Bar */}
          <TrustStrip />

          {/* 3. Nossos Serviços */}
          <ServicesSection onOpenWhatsApp={handleOpenWhatsApp} />

          {/* 4. Sobre Nós */}
          <AboutSection onOpenWhatsApp={handleOpenWhatsApp} />

          {/* 5. Nossa Estrutura */}
          <SpacesSection onOpenWhatsApp={handleOpenWhatsApp} />

          {/* 6. Por que escolher o Megan Hotel Dog */}
          <WhyChooseSection />

          {/* 7. Momentos & Cuidados (AI Gallery + Banho Video) */}
          <MomentsSection />

          {/* 8. O que nossos clientes dizem */}
          <TestimonialsSection onOpenWhatsApp={handleOpenWhatsApp} />

          {/* 9. Contato / WhatsApp CTA */}
          <ContactSection onOpenWhatsApp={handleOpenWhatsApp} />
        </main>

        {/* 10. Rodapé */}
        <Footer onOpenWhatsApp={handleOpenWhatsApp} />

        {/* Interactive WhatsApp Intake Modal */}
        <WhatsAppModal
          isOpen={modalOpen}
          presetService={presetService}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
