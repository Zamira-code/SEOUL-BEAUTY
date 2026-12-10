import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BlogArticle, Product } from '../../types';
import { CartDrawer } from './CartDrawer';
import { CatalogSection } from './CatalogSection';
import { EditorialSections } from './EditorialSections';
import { HeroSection } from './HeroSection';
import { StorefrontHeader } from './StorefrontHeader';
import {
  AccountCrmModal,
  BlogArticleModal,
  ProductDetailModal,
  SearchModal,
  WishlistDrawer,
} from './StorefrontModals';

export function StorefrontView() {
  const { setAppMode } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const [selectedBrand, setSelectedBrand] = useState<string>('Все бренды');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'new'>('popular');
  const [searchQuery, setSearchQuery] = useState('');

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2400);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9FB] text-[#171638] flex flex-col">
      <StorefrontHeader
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onNavigateSection={scrollToSection}
      />

      <main className="flex-1">
        <HeroSection
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            scrollToSection('catalog');
          }}
          onGoToCatalog={() => scrollToSection('catalog')}
          onOpenCrm={() => setAppMode('crm')}
        />

        <CatalogSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProduct={setActiveProduct}
          onAddedToCart={() => showToast('Товар добавлен в корзину')}
        />

        <EditorialSections
          onSelectBrand={(brand) => {
            setSelectedBrand(brand);
            setSelectedCategory('Все');
            scrollToSection('catalog');
          }}
          onSelectArticle={setActiveArticle}
        />
      </main>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        onSelectProduct={setActiveProduct}
      />
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setActiveProduct}
      />
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddedToCart={() => showToast('Товар добавлен в корзину')}
      />
      <BlogArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
      <AccountCrmModal open={accountOpen} onClose={() => setAccountOpen(false)} />

      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-[#171638] text-white px-4 py-3 rounded-2xl shadow-xl text-sm font-medium">
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              setCartOpen(true);
            }}
            className="text-xs font-semibold text-[#C5A6F5] hover:underline cursor-pointer"
          >
            Открыть корзину
          </button>
        </div>
      )}
    </div>
  );
}
