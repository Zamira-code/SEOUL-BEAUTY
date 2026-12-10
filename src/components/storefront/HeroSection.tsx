import React from 'react';
import {
  ArrowRight,
  Droplets,
  Gift,
  ShieldCheck,
  Sparkles,
  Sun,
  Truck,
  Waves,
} from 'lucide-react';
import { PRODUCT_IMAGES } from '../../data/seedData';

interface HeroSectionProps {
  onSelectCategory: (category: string) => void;
  onGoToCatalog: () => void;
  onOpenCrm: () => void;
}

const HERO_CATEGORIES: {
  label: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { label: 'Уход за лицом', category: 'Все', icon: Sparkles },
  { label: 'Сыворотки', category: 'Сыворотки', icon: Droplets },
  { label: 'Тонеры', category: 'Тонеры', icon: Waves },
  { label: 'Кремы', category: 'Кремы', icon: Sparkles },
  { label: 'Очищение', category: 'Очищение', icon: Droplets },
  { label: 'Маски', category: 'Маски', icon: Sparkles },
  { label: 'Солнцезащита', category: 'Солнцезащита', icon: Sun },
  { label: 'Уход за волосами', category: 'Уход за волосами', icon: Waves },
  { label: 'Наборы', category: 'Наборы', icon: Gift },
];

export function HeroSection({
  onSelectCategory,
  onGoToCatalog,
  onOpenCrm,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative bg-gradient-to-b from-[#FCECF2] via-[#FFF6F9] to-[#FFF9FB] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-5 pb-6">
        <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_-20px_rgba(194,24,91,0.18)] border border-[#F5DCE6] bg-[#FCE7EF]">
          <div className="relative w-full h-[260px] sm:h-[380px] lg:h-[520px] overflow-hidden">
            <img
              src={PRODUCT_IMAGES.heroBanner}
              alt="SEOUL BEAUTY — Корейская косметика для здоровой и сияющей кожи"
              referrerPolicy="no-referrer"
              className="w-full h-[116%] -mt-[8%] object-cover object-[center_45%]"
            />

            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2A0E1B]/45 via-[#2A0E1B]/10 to-transparent pointer-events-none lg:hidden" />

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onGoToCatalog}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D81B60] hover:bg-[#B81450] text-white text-sm font-semibold shadow-lg shadow-[#D81B60]/25 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Перейти в каталог</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenCrm}
                  className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/90 backdrop-blur-md hover:bg-white text-[#171638] text-sm font-semibold border border-[#EAE5F3] shadow-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Открыть CRM панель</span>
                </button>
              </div>

              <div className="hidden xl:flex items-center gap-5 bg-white/88 backdrop-blur-md px-5 py-2.5 rounded-full border border-[#F2DCE6] text-xs font-medium text-[#3D354B]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C2185B]" />
                  100% оригинал из Сеула
                </span>
                <span aria-hidden="true" className="text-[#D4BAC6]">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#C2185B]" />
                  Быстрая доставка по КР
                </span>
                <span aria-hidden="true" className="text-[#D4BAC6]">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-[#C2185B]" />
                  Выгодные наборы
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 bg-white/90 backdrop-blur-sm border border-[#F2E4EB] rounded-2xl p-2 sm:p-3 shadow-[0_8px_30px_-12px_rgba(23,22,56,0.06)]">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:grid sm:grid-cols-5 lg:grid-cols-9">
            {HERO_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => onSelectCategory(cat.category)}
                  className="group flex flex-col items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl hover:bg-[#FDF2F6] transition-colors shrink-0 min-w-[96px] sm:min-w-0 cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-full bg-[#FDF2F6] group-hover:bg-[#FCE2EC] text-[#C2185B] flex items-center justify-center transition-colors">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-medium text-[#2F2A3B] group-hover:text-[#C2185B] whitespace-nowrap text-center">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
