import React from 'react';
import { motion } from 'motion/react';
import { Home, Bone, Bath, Utensils, HeartPulse, PawPrint } from 'lucide-react';

interface ServicesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const SERVICES = [
  {
    id: 'hospedagem',
    icon: Home,
    title: 'Hospedagem',
    description: 'Ambientes seguros e confortáveis para o seu pet.',
    whatsappLabel: 'Hospedagem Pet',
  },
  {
    id: 'daycare',
    icon: Bone,
    title: 'Day Care',
    description: 'Diversão e companhia enquanto você cuida da sua rotina.',
    whatsappLabel: 'Day Care',
  },
  {
    id: 'banho-tosa',
    icon: Bath,
    title: 'Banho e Tosa',
    description: 'Higiene e beleza com profissionais especializados.',
    whatsappLabel: 'Banho e Tosa',
  },
  {
    id: 'alimentacao',
    icon: Utensils,
    title: 'Alimentação Premium',
    description: 'Refeições balanceadas com muito sabor e qualidade.',
    whatsappLabel: 'Alimentação Premium',
  },
  {
    id: 'cuidados-especiais',
    icon: HeartPulse,
    title: 'Cuidados Especiais',
    description: 'Atenção e carinho para pets que precisam de cuidados extras.',
    whatsappLabel: 'Cuidados Especiais',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="servicos"
      className="relative bg-gradient-to-b from-[#1F0525] via-[#27072F] to-[#1D0423] text-white py-14 sm:py-20 overflow-hidden"
    >
      {/* Subtle ambient magenta glow */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[540px] h-[280px] rounded-full bg-[#E0338A]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#F04B9C]">
            <PawPrint className="w-4 h-4 text-[#F04B9C]" />
            <span>Nossos Serviços</span>
            <PawPrint className="w-4 h-4 text-[#F04B9C]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            Tudo o que <span className="text-[#F04B9C]">seu pet</span> precisa!
          </h2>
        </motion.div>

        {/* 5-Column Service Cards matching Megan Hotel Dog mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center justify-between rounded-3xl border border-[#E0338A]/30 bg-gradient-to-b from-[#330A3D]/85 to-[#24062C]/95 p-6 sm:p-7 shadow-lg hover:border-[#F04B9C]/70 transition-colors duration-200"
              >
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl border border-[#E0338A]/40 bg-[#E0338A]/10 flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7 text-[#F04B9C]" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#D8C2E3] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenWhatsApp(service.whatsappLabel)}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#E0338A] hover:bg-[#C62276] text-white text-xs sm:text-sm font-bold shadow-md transition-all duration-150 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                >
                  Saiba mais
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom centered action */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Conhecer todos os serviços')}
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full border border-[#E0338A]/50 bg-[#2C0835]/80 hover:bg-[#E0338A] text-white text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04B9C]"
          >
            <span>Ver todos os serviços</span>
            <PawPrint className="w-4 h-4 text-[#F9A8D4]" />
          </button>
        </div>
      </div>
    </section>
  );
};
