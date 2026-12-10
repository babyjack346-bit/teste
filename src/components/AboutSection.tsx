import React from 'react';
import { motion } from 'motion/react';
import { Heart, PawPrint, ShieldCheck } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { MEDIA_ASSETS } from '../assets/media';

interface AboutSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const STATS = [
  { icon: Heart, value: '5+', label: 'Anos de experiência' },
  { icon: PawPrint, value: '+1000', label: 'Pets hospedados' },
  { icon: ShieldCheck, value: '100%', label: 'Amor e dedicação' },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="conheca"
      className="relative bg-gradient-to-b from-[#1D0423] to-[#26062E] text-white py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Official Megan Hotel Dog Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#E0338A]/45 bg-[#2D0936] shadow-2xl aspect-square max-w-[540px] mx-auto">
              <SmartMedia
                src={MEDIA_ASSETS.aboutMeganPhoto}
                alt="Equipe Megan Hotel Dog cuidando com carinho de um Golden Retriever"
                className="w-full h-full object-cover object-top"
                containerClassName="w-full h-full"
              />
            </div>
          </motion.div>

          {/* Right Column: Sobre Nós Narrative & Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#F04B9C]">
              <PawPrint className="w-4 h-4 text-[#F04B9C]" />
              <span>Sobre Nós</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-white">
              Cuidado e dedicação que fazem a{' '}
              <span className="text-[#F04B9C]">diferença!</span>
            </h2>

            <p className="text-base sm:text-lg text-[#D8C2E3] leading-relaxed max-w-[58ch]">
              No Megan Hotel Dog, cada pet é tratado com amor, carinho e respeito. Nossa missão é
              proporcionar uma experiência única, com muito conforto, segurança e diversão todos os
              dias.
            </p>

            {/* 3 Quantitative Highlights */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div className="w-11 h-11 rounded-full border border-[#E0338A]/45 bg-[#E0338A]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#F04B9C]" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-xl sm:text-2xl text-white tabular-nums leading-none">
                        {stat.value}
                      </p>
                      <p className="text-xs sm:text-sm text-[#D8C2E3] mt-1 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Conhecer a História')}
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#E0338A] hover:bg-[#C62276] text-white font-semibold text-sm sm:text-base rounded-full shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
              >
                <span>Conheça nossa história</span>
                <PawPrint className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
