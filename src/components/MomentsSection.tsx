import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Heart, Volume2, VolumeX, PawPrint } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { MEDIA_ASSETS } from '../assets/media';

interface MomentItem {
  id: string;
  caption: string;
  src: string;
  aspect: string;
}

const MOMENTS: MomentItem[] = [
  {
    id: 'm1',
    caption: 'Corrida feliz no gramado ensolarado',
    src: MEDIA_ASSETS.serviceDaycareSocial,
    aspect: 'w-[320px] sm:w-[420px] h-[340px] sm:h-[400px]',
  },
  {
    id: 'm2',
    caption: 'Soneca tranquila no lounge dos gatos',
    src: MEDIA_ASSETS.spaceCatLounge,
    aspect: 'w-[300px] sm:w-[370px] h-[340px] sm:h-[400px]',
  },
  {
    id: 'm3',
    caption: 'Descanso merecido após um dia de diversão',
    src: MEDIA_ASSETS.serviceHospedagemSuite,
    aspect: 'w-[320px] sm:w-[400px] h-[340px] sm:h-[400px]',
  },
  {
    id: 'm4',
    caption: 'Cuidado gentil e relaxante no spa',
    src: MEDIA_ASSETS.serviceBanhoTosa,
    aspect: 'w-[290px] sm:w-[360px] h-[340px] sm:h-[400px]',
  },
  {
    id: 'm5',
    caption: 'Convivência alegre entre cães e gatos',
    src: MEDIA_ASSETS.contactHappyDog,
    aspect: 'w-[310px] sm:w-[390px] h-[340px] sm:h-[400px]',
  },
  {
    id: 'm6',
    caption: 'Atenção positiva e conexão no jardim',
    src: MEDIA_ASSETS.serviceAdestramento,
    aspect: 'w-[320px] sm:w-[410px] h-[340px] sm:h-[400px]',
  },
];

export const MomentsSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const trackItems = [...MOMENTS, ...MOMENTS];

  const toggleSound = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    if (!nextMuted && videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
    }
    setIsMuted(nextMuted);
  };

  return (
    <section
      id="momentos"
      className="relative bg-[#1B0421] text-white pt-16 sm:pt-24 pb-20 sm:pb-24 overflow-hidden"
    >
      {/* Featured Grooming Video Spotlight */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="rounded-3xl border border-[#E0338A]/35 bg-gradient-to-br from-[#2F0838] to-[#210528] p-6 sm:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#F04B9C]">
              <PawPrint className="w-4 h-4 text-[#F04B9C]" />
              <span>Banho, Tosa & Cuidado Real</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] text-white">
              Carinho e paciência em cada{' '}
              <span className="text-[#F04B9C]">momento do cuidado.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#D8C2E3] leading-relaxed max-w-[54ch]">
              No Megan Hotel Dog, cada sessão de escovação, secagem e banho é feita respeitando o
              tempo e o bem-estar do seu cãozinho, para que ele saia tranquilo, limpo e feliz.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-[#F9A8D4] font-medium">
              <span>Escovação delicada</span>
              <span aria-hidden="true">·</span>
              <span>Secagem confortável</span>
              <span aria-hidden="true">·</span>
              <span>Acompanhamento com afeto</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[290px] sm:max-w-[320px] rounded-3xl overflow-hidden border-2 border-[#E0338A]/50 bg-[#140219] shadow-2xl aspect-[9/16]">
              <video
                ref={videoRef}
                src={MEDIA_ASSETS.groomingVideo}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                controls
                preload="metadata"
                aria-label="Cuidado de escovação e banho no Megan Hotel Dog"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={toggleSound}
                aria-label={isMuted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
                className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1B0421]/85 hover:bg-[#E0338A] text-white text-xs font-semibold shadow-md backdrop-blur-sm transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-[#F04B9C]" />
                    <span>Som</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-white" />
                    <span>Ativo</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2.5 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#F04B9C]">
            <span>Galeria & Momentos</span>
            <Heart className="w-4 h-4 fill-[#F04B9C] text-[#F04B9C]" />
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.15] text-white">
            Felicidade que <span className="text-[#F04B9C]">dá vontade de guardar.</span>
          </h3>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#E0338A]/40 bg-[#2C0835] hover:bg-[#E0338A] text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={isPaused}
        >
          {isPaused ? (
            <Play className="w-4 h-4 text-[#F9A8D4]" />
          ) : (
            <Pause className="w-4 h-4 text-[#F9A8D4]" />
          )}
          <span>{isPaused ? 'Retomar galeria' : 'Pausar galeria'}</span>
        </button>
      </div>

      {/* Smooth Horizontal Marquee Gallery (AI images only) */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div className={`animate-marquee gap-5 sm:gap-7 px-3 ${isPaused ? 'paused' : ''}`}>
          {trackItems.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className={`${item.aspect} relative shrink-0 rounded-3xl overflow-hidden shadow-lg border border-[#E0338A]/30 bg-[#2D0936] group`}
            >
              <SmartMedia
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1B0421]/90 via-transparent to-transparent opacity-90"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white text-sm sm:text-base font-medium leading-snug">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
