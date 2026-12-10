import React, { useState } from 'react';
import { Heart, LayoutDashboard, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LotusLogo } from './LotusLogo';

interface StorefrontHeaderProps {
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Главная' },
  { id: 'catalog', label: 'Каталог' },
  { id: 'brands', label: 'Бренды' },
  { id: 'promotions', label: 'Акции' },
  { id: 'blog', label: 'Блог' },
  { id: 'about', label: 'О нас' },
  { id: 'contacts', label: 'Контакты' },
];

export function StorefrontHeader({
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAccount,
  onNavigateSection,
}: StorefrontHeaderProps) {
  const { cart, wishlist, setAppMode, settings } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#F2E4EB]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigateSection('hero')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] rounded-lg px-1"
        >
          <LotusLogo variant="beauty" className="w-8 h-8 shrink-0" />
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#171638] whitespace-nowrap">
            {settings.storeName}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateSection(item.id)}
              className="text-sm font-medium text-[#4A4358] hover:text-[#C2185B] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#C2185B] cursor-pointer focus-visible:outline-none focus-visible:text-[#C2185B]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Utility Icons + Primary CRM Switch / Cart Action */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Поиск товаров"
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#3D354B] hover:bg-[#FDF2F6] hover:text-[#C2185B] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="Избранное"
            className="relative w-10 h-10 flex items-center justify-center rounded-full text-[#3D354B] hover:bg-[#FDF2F6] hover:text-[#C2185B] transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C2185B] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Корзина"
            className="relative w-10 h-10 flex items-center justify-center rounded-full text-[#3D354B] hover:bg-[#FDF2F6] hover:text-[#C2185B] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C2185B] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Личный кабинет"
            className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full text-[#3D354B] hover:bg-[#FDF2F6] hover:text-[#C2185B] transition-colors cursor-pointer"
          >
            <User className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setAppMode('crm')}
            className="hidden md:inline-flex items-center gap-1.5 ml-1 px-4 py-2 rounded-full bg-[#171638] hover:bg-[#29265B] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-[#C5A6F5]" />
            <span>CRM Система</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Меню"
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full text-[#3D354B] hover:bg-[#FDF2F6] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#F2E4EB] bg-white px-4 py-4 space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigateSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#171638] hover:bg-[#FDF2F6] hover:text-[#C2185B] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-[#F2E4EB] flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccount();
              }}
              className="flex-1 py-2.5 px-4 rounded-xl border border-[#EAE5F3] text-sm font-semibold text-[#171638]"
            >
              Кабинет
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setAppMode('crm');
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#171638] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <LayoutDashboard className="w-4 h-4 text-[#C5A6F5]" />
              <span>CRM Система</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
