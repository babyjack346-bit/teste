import React from 'react';
import { Phone, MessageCircle, Instagram } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#140219] text-white pt-14 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={52} />
              <div>
                <p className="font-display font-bold text-xl text-white leading-tight">
                  Megan Hotel Dog
                </p>
                <p className="text-xs font-semibold text-[#F04B9C] tracking-wide">
                  Hotel · Day Care · Banho e Tosa
                </p>
              </div>
            </div>
            <p className="text-sm text-[#D8C2E3] leading-relaxed max-w-[36ch]">
              Mais que um hotel, um lugar de amor e cuidado! Aqui seu pet se sente sempre em casa.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#F04B9C] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8C2E3]">
              <li>
                <a href="#inicio" className="hover:text-[#F04B9C] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#F04B9C] transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#F04B9C] transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#F04B9C] transition-colors">
                  Estrutura
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#F04B9C] transition-colors">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#F04B9C] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#F04B9C] tracking-wide">
              Nossos Serviços
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8C2E3]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWhatsApp('Hospedagem Pet')}
                  className="hover:text-[#F04B9C] transition-colors cursor-pointer"
                >
                  Hospedagem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWhatsApp('Day Care')}
                  className="hover:text-[#F04B9C] transition-colors cursor-pointer"
                >
                  Day Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWhatsApp('Banho e Tosa')}
                  className="hover:text-[#F04B9C] transition-colors cursor-pointer"
                >
                  Banho e Tosa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWhatsApp('Alimentação Premium')}
                  className="hover:text-[#F04B9C] transition-colors cursor-pointer"
                >
                  Alimentação Premium
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWhatsApp('Cuidados Especiais')}
                  className="hover:text-[#F04B9C] transition-colors cursor-pointer"
                >
                  Cuidados Especiais
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#F04B9C] tracking-wide">
              Contato
            </h3>
            <div className="space-y-3 text-sm text-[#EADAF2]">
              <a
                href="tel:+5511945868381"
                className="flex items-center gap-3 hover:text-[#F04B9C] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F04B9C] shrink-0" />
                <span className="tabular-nums font-medium">(11) 94586-8381</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#F04B9C] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#F04B9C] shrink-0" />
                <span>WhatsApp · Atendimento Personalizado</span>
              </button>

              <div className="flex items-center gap-3 text-[#D8C2E3]">
                <Instagram className="w-4 h-4 text-[#F04B9C] shrink-0" />
                <span>Instagram · @meganhoteldog</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C2E3]/70">
          <p>© {currentYear} Megan Hotel Dog. Todos os direitos reservados.</p>
          <p>Carinho em cada detalhe · Amor e cuidado pet.</p>
        </div>
      </div>
    </footer>
  );
};
