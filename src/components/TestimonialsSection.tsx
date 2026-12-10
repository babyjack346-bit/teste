import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, PawPrint, MessageCircle } from 'lucide-react';

interface TestimonialsSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    label: 'Avaliação de Tutor · Hospedagem',
    placeholderQuote:
      'Espaço preparado para receber o depoimento verdadeiro de um tutor que confiou a estadia do seu pet à nossa equipe.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
  {
    id: 'slot-2',
    label: 'Avaliação de Tutor · Day Care',
    placeholderQuote:
      'Espaço reservado para compartilhar a experiência real de famílias que acompanham o dia a dia do seu melhor amigo aqui.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
  {
    id: 'slot-3',
    label: 'Avaliação de Tutor · Banho e Tosa',
    placeholderQuote:
      'Área pronta para publicar novas histórias autênticas de carinho, confiança e bem-estar vividas no nosso espaço.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="depoimentos"
      className="relative bg-gradient-to-b from-[#1B0421] to-[#26062E] text-white py-16 sm:py-24 overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#F04B9C]">
            <PawPrint className="w-4 h-4 text-[#F04B9C]" />
            <span>O que nossos clientes dizem</span>
            <PawPrint className="w-4 h-4 text-[#F04B9C]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            Quem ama, <span className="text-[#F04B9C]">recomenda.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#D8C2E3] leading-relaxed">
            Espaços reservados para exibir avaliações reais e verificadas dos tutores da nossa
            família pet.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIAL_SLOTS.map((slot, idx) => (
            <motion.article
              key={slot.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-[#E0338A]/30 bg-gradient-to-b from-[#330A3D]/80 to-[#24062C]/90 p-7 sm:p-8 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <Quote className="w-7 h-7 text-[#E0338A]" strokeWidth={1.75} />
                  <div className="flex items-center gap-1" aria-label="Espaço para avaliação de 5 estrelas">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 text-[#F04B9C] fill-[#F04B9C]/35"
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs font-semibold text-[#F9A8D4] mb-3">{slot.label}</p>
                <p className="text-sm sm:text-base text-[#EADAF2] leading-relaxed italic">
                  “{slot.placeholderQuote}”
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full border border-dashed border-[#E0338A]/70 bg-[#1B0421] flex items-center justify-center text-xs font-semibold text-[#F04B9C] shrink-0">
                  Pet
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-white">
                    {slot.tutorPlaceholder}
                  </p>
                  <p className="text-xs text-[#D8C2E3]">{slot.petPlaceholder}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Enviar Depoimento')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D8C2E3] hover:text-[#F04B9C] transition-colors cursor-pointer py-2"
          >
            <MessageCircle className="w-4 h-4 text-[#F04B9C]" />
            <span>Já é cliente? Envie sua avaliação pelo WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
};
