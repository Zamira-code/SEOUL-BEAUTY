import React, { useMemo, useState } from 'react';
import { Check, Heart, ShoppingBag, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Product, ProductCategory } from '../../types';

interface CatalogSectionProps {
  selectedCategory: ProductCategory | 'Все';
  onSelectCategory: (category: ProductCategory | 'Все') => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'new';
  onSortChange: (sort: 'popular' | 'price-asc' | 'price-desc' | 'new') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddedToCart: () => void;
}

export function CatalogSection({
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  onAddedToCart,
}: CatalogSectionProps) {
  const { products, categories, wishlist, toggleWishlist, addToCart, cart } = useApp();
  const [spotlight, setSpotlight] = useState<'all' | 'new' | 'bestsellers' | 'sale'>('all');

  const categoryTabs = useMemo(
    () => ['Все', ...categories.map((c) => c.name)],
    [categories]
  );

  const brands = useMemo(
    () => ['Все бренды', ...Array.from(new Set(products.map((p) => p.brand)))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch = selectedCategory === 'Все' || p.category === selectedCategory;
      const brandMatch = selectedBrand === 'Все бренды' || p.brand === selectedBrand;
      const spotlightMatch =
        spotlight === 'all' ||
        (spotlight === 'new' && Boolean(p.isNew)) ||
        (spotlight === 'bestsellers' && Boolean(p.isBestseller)) ||
        (spotlight === 'sale' && Boolean(p.oldPrice && p.oldPrice > p.price));
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && brandMatch && spotlightMatch && searchMatch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'new') {
      return [...list].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    }
    return [...list].sort((a, b) => b.soldCount - a.soldCount);
  }, [products, selectedCategory, selectedBrand, spotlight, searchQuery, sortBy]);

  return (
    <section id="catalog" className="py-14 sm:py-16 bg-[#FFF9FB]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C2185B] mb-2">
              Каталог корейской косметики
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171638] text-balance">
              Популярные средства и бестселлеры
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Найти средство или бренд..."
                className="w-56 sm:w-64 pl-4 pr-3 py-2 rounded-xl bg-white border border-[#EAE5F3] text-sm text-[#171638] placeholder:text-[#77758D] focus:outline-none focus:border-[#C2185B]"
              />
            </div>

            <div className="flex items-center gap-2 bg-white border border-[#EAE5F3] rounded-xl px-3 py-2">
              <SlidersHorizontal className="w-4 h-4 text-[#77758D]" />
              <select
                value={selectedBrand}
                onChange={(e) => onSelectBrand(e.target.value)}
                aria-label="Фильтр по бренду"
                className="text-sm font-medium text-[#171638] bg-transparent focus:outline-none cursor-pointer"
              >
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as 'popular' | 'price-asc' | 'price-desc' | 'new')
              }
              aria-label="Сортировка"
              className="bg-white border border-[#EAE5F3] rounded-xl px-3 py-2 text-sm font-medium text-[#171638] focus:outline-none cursor-pointer"
            >
              <option value="popular">По популярности</option>
              <option value="new">Сначала новинки</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
            </select>
          </div>
        </div>

        {/* Spotlight Filter Strip: Новинки / Бестселлеры / Со скидкой */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {[
            { id: 'all', label: 'Весь ассортимент' },
            { id: 'bestsellers', label: 'Бестселлеры' },
            { id: 'new', label: 'Новинки' },
            { id: 'sale', label: 'Со скидкой' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setSpotlight(item.id as 'all' | 'new' | 'bestsellers' | 'sale')
              }
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                spotlight === item.id
                  ? 'bg-[#C2185B] text-white'
                  : 'bg-[#FBF0F5] text-[#8E244D] hover:bg-[#F7DCE8]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-[#F2E4EB]">
          {categoryTabs.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#171638] text-white'
                    : 'bg-white text-[#4A4358] border border-[#EAE5F3] hover:border-[#C2185B] hover:text-[#C2185B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EAE5F3] p-12 text-center">
            <Sparkles className="w-8 h-8 text-[#C2185B] mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-[#171638] mb-1">
              Средства не найдены
            </h3>
            <p className="text-sm text-[#77758D] mb-5">
              Попробуйте сбросить фильтры категории или изменить поисковый запрос.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('Все');
                onSelectBrand('Все бренды');
                onSearchChange('');
              }}
              className="px-5 py-2.5 rounded-full bg-[#171638] text-white text-sm font-semibold cursor-pointer"
            >
              Показать весь каталог
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isWished = wishlist.includes(product.id);
              const inCartQty =
                cart.find((item) => item.productId === product.id)?.quantity ?? 0;
              const discountPct = product.oldPrice
                ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
                : 0;
              const outOfStock = product.stock === 0;

              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-[#F1E6EC] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(23,22,56,0.14)]"
                >
                  {/* Product Studio Image */}
                  <div className="relative aspect-[4/3] bg-[#FBF4F7] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full h-full block cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={isWished ? 'Убрать из избранного' : 'Добавить в избранное'}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        isWished
                          ? 'bg-[#C2185B] text-white'
                          : 'bg-white/90 text-[#4A4358] hover:text-[#C2185B]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isWished ? 'fill-current' : ''}`} />
                    </button>

                    {discountPct > 0 && !outOfStock && (
                      <span className="absolute top-3 left-3 text-xs font-semibold text-[#C2185B] bg-white/92 backdrop-blur-sm px-2.5 py-1 rounded-md">
                        −{discountPct}%
                      </span>
                    )}
                    {outOfStock && (
                      <span className="absolute top-3 left-3 text-xs font-semibold text-[#77758D] bg-white/95 px-2.5 py-1 rounded-md">
                        Нет в наличии
                      </span>
                    )}
                  </div>

                  {/* Card Details */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-[#77758D] mb-1.5">
                      <span className="font-semibold text-[#A879F5]">{product.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.volume}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left text-base font-semibold text-[#171638] hover:text-[#C2185B] transition-colors line-clamp-2 mb-3 cursor-pointer"
                    >
                      {product.name}
                    </button>

                    <div className="mt-auto pt-3 border-t border-[#F6EFF3] flex items-center justify-between gap-3">
                      <div className="tabular-nums">
                        <span className="text-lg font-bold text-[#171638]">
                          {product.price.toLocaleString('ru-RU')} сом
                        </span>
                        {product.oldPrice && (
                          <span className="block text-xs text-[#9C97AD] line-through">
                            {product.oldPrice.toLocaleString('ru-RU')} сом
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={outOfStock}
                        onClick={() => {
                          addToCart(product.id, 1);
                          onAddedToCart();
                        }}
                        className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          outOfStock
                            ? 'bg-[#F3F0F7] text-[#9C97AD] cursor-not-allowed'
                            : inCartQty > 0
                              ? 'bg-[#20A464] hover:bg-[#198E55] text-white'
                              : 'bg-[#171638] hover:bg-[#C2185B] text-white'
                        }`}
                      >
                        {inCartQty > 0 ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>В корзине ({inCartQty})</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>{outOfStock ? 'Ожидается' : 'В корзину'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
