import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { MEDIA_ASSETS } from '../assets/media';

interface ContactSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="contato"
      className="relative bg-gradient-to-r from-[#380B42] via-[#2C0835] to-[#1B0421] text-white py-14 sm:py-20 overflow-hidden border-t border-[#E0338A]/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* AI Pet Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#E0338A]/45 shadow-2xl aspect-[4/3] bg-[#2D0936]">
              <SmartMedia
                src={MEDIA_ASSETS.contactHappyDog}
                alt="Cachorro Golden Retriever feliz e gato descansando juntos"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                containerClassName="w-full h-full"
              />
            </div>
          </motion.div>

          {/* CTA Content matching Megan Hotel Dog bottom banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 text-center lg:text-left"
          >
            <p className="inline-flex items-center justify-center lg:justify-start gap-2 text-sm font-semibold text-[#F04B9C]">
              <Heart className="w-4 h-4 fill-[#F04B9C] text-[#F04B9C]" />
              <span>Megan Hotel Dog</span>
              <Heart className="w-4 h-4 fill-[#F04B9C] text-[#F04B9C]" />
            </p>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] text-white">
              Pronto para proporcionar{' '}
              <span className="text-[#F04B9C]">dias incríveis</span> para o seu melhor amigo?
            </h2>

            <p className="text-base sm:text-lg text-[#D8C2E3] leading-relaxed max-w-[50ch] mx-auto lg:mx-0">
              Entre em contato com o Megan Hotel Dog e garanta hospedagem segura, day care e banho
              e tosa com muito amor em cada detalhe.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-2">
              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#E0338A] hover:bg-[#C62276] text-white font-bold text-sm sm:text-base tracking-wide rounded-full shadow-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                <span>Fale conosco pelo WhatsApp!</span>
              </button>

              <a
                href="tel:+5511945868381"
                className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold text-white hover:text-[#F04B9C] transition-colors py-2 whitespace-nowrap"
              >
                <Phone className="w-5 h-5 text-[#F04B9C]" />
                <span className="tabular-nums">(11) 94586-8381</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
