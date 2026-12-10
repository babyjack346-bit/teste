import React from 'react';
import { Heart, ShieldCheck, PawPrint, Home } from 'lucide-react';
import { motion } from 'motion/react';

const TRUST_ITEMS = [
  {
    icon: Heart,
    title: 'Muito amor',
    description: 'em cada detalhe',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança',
    description: 'e monitoramento 24h',
  },
  {
    icon: PawPrint,
    title: 'Diversão',
    description: 'e atividades diárias',
  },
  {
    icon: Home,
    title: 'Ambiente',
    description: 'aconchegante e seguro',
  },
];

export const TrustStrip: React.FC = () => {
  return (
    <section className="relative bg-[#1F0525] text-white pt-6 sm:pt-10 pb-10 sm:pb-14">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E0338A]/30 bg-gradient-to-b from-[#330A3D]/90 to-[#24062C]/95 shadow-2xl px-4 py-7 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center text-center px-6 py-4 lg:py-2 group"
                >
                  <div className="w-12 h-12 rounded-2xl border border-[#E0338A]/40 bg-[#E0338A]/10 flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-105 group-hover:border-[#F04B9C]">
                    <Icon className="w-6 h-6 text-[#F04B9C]" strokeWidth={1.75} />
                  </div>
                  <h2 className="font-display font-bold text-base sm:text-lg text-white">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#D8C2E3] mt-0.5">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
