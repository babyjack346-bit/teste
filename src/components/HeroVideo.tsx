import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo"
      className="relative w-full bg-[#2B0631] overflow-hidden"
    >
      {/* Full-width 16:9 container with object-contain so the video renders with ZERO zoom and ZERO cropping */}
      <div className="relative w-full aspect-video max-h-[100svh] mx-auto flex items-center justify-center bg-[#2B0631]">
        <video
          src={MEDIA_ASSETS.heroVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-contain block"
        />
      </div>

      {/* Seamless organic bottom transition into the Deep Plum trust band */}
      <div className="relative -mt-8 sm:-mt-12 z-10 pointer-events-none">
        <WaveDivider fill="#1F0525" accentLayer />
      </div>
    </section>
  );
};
