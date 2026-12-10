import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Heart,
  LayoutDashboard,
  LogOut,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BlogArticle, OrderStatus, Product } from '../../types';

export function ProductDetailModal({
  product,
  onClose,
  onAddedToCart,
}: {
  product: Product | null;
  onClose: () => void;
  onAddedToCart: () => void;
}) {
  const { addToCart, wishlist, toggleWishlist, settings } = useApp();
  const [qty, setQty] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  useEffect(() => {
    setQty(1);
    setActiveImageIdx(0);
    setSelectedVariantIdx(0);
  }, [product?.id]);

  if (!product) return null;

  const images =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const variants = product.variants && product.variants.length > 0 ? product.variants : null;
  const activeVariant = variants ? variants[selectedVariantIdx] ?? variants[0] : null;
  const activePrice = activeVariant ? activeVariant.price : product.price;
  const activeOldPrice = activeVariant ? activeVariant.oldPrice : product.oldPrice;
  const activeStock = activeVariant ? activeVariant.stock : product.stock;

  const isWished = wishlist.includes(product.id);
  const outOfStock = activeStock === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#171638]/45 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#EAE5F3] grid grid-cols-1 md:grid-cols-2 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 text-[#171638] flex items-center justify-center hover:bg-[#F8F6FC] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-[#FBF4F7] flex flex-col justify-between">
          <div className="aspect-square overflow-hidden">
            <img
              src={images[activeImageIdx] ?? product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="p-3 bg-white/80 border-t border-[#F2E4EB] flex items-center gap-2 overflow-x-auto">
              {images.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer ${
                    activeImageIdx === idx ? 'border-[#C2185B]' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#77758D]">
              <span className="font-semibold text-[#C2185B]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeVariant ? activeVariant.label : product.volume}</span>
            </div>

            <h2 className="font-serif text-2xl font-semibold text-[#171638]">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-bold text-[#171638]">
                {activePrice.toLocaleString('ru-RU')} {settings.currency}
              </span>
              {activeOldPrice && (
                <span className="text-sm text-[#9C97AD] line-through">
                  {activeOldPrice.toLocaleString('ru-RU')} {settings.currency}
                </span>
              )}
            </div>

            {variants && (
              <div className="pt-1">
                <p className="text-xs font-semibold text-[#5E586F] mb-2">
                  Выберите объем / оттенок:
                </p>
                <div className="flex flex-wrap gap-2">
                  {variants.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantIdx(idx);
                        setQty(1);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedVariantIdx === idx
                          ? 'bg-[#171638] text-white border-[#171638]'
                          : 'bg-[#FFF9FB] text-[#4A4358] border-[#EAE5F3] hover:border-[#C2185B]'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="text-sm text-[#4A4358] leading-relaxed">{product.description}</p>

            <div className="pt-2 space-y-2 text-xs text-[#5E586F]">
              <p>
                <span className="font-semibold text-[#171638]">Тип кожи: </span>
                {product.skinType}
              </p>
              <p>
                <span className="font-semibold text-[#171638]">Ключевые активы: </span>
                {product.ingredients}
              </p>
              <p>
                <span className="font-semibold text-[#171638]">Наличие на складе: </span>
                <span className={outOfStock ? 'text-[#DC2626]' : 'text-[#20A464] font-medium'}>
                  {outOfStock ? 'Нет в наличии' : `${activeStock} шт. готовы к отправке`}
                </span>
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EAE5F3] flex items-center gap-3">
            <div className="inline-flex items-center border border-[#EAE5F3] rounded-xl h-11">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 h-full text-sm font-semibold cursor-pointer"
              >
                −
              </button>
              <span className="px-2 text-sm font-semibold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(Math.max(1, activeStock), q + 1))}
                className="px-3 h-full text-sm font-semibold cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={outOfStock}
              onClick={() => {
                addToCart(product.id, qty, activeVariant?.label, activePrice);
                onAddedToCart();
                onClose();
              }}
              className="flex-1 h-11 px-5 rounded-xl bg-[#D81B60] hover:bg-[#B81450] disabled:bg-[#EAE5F3] disabled:text-[#9C97AD] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{outOfStock ? 'Нет в наличии' : 'Добавить в корзину'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="В избранное"
              className={`w-11 h-11 rounded-xl border flex items-center justify-center cursor-pointer ${
                isWished
                  ? 'border-[#C2185B] bg-[#FDF2F6] text-[#C2185B]'
                  : 'border-[#EAE5F3] text-[#4A4358]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWished ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WishlistDrawer({
  open,
  onClose,
  onSelectProduct,
}: {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (p: Product) => void;
}) {
  const { products, wishlist, toggleWishlist, addToCart, settings } = useApp();
  if (!open) return null;

  const wishedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#171638]/40 backdrop-blur-xs" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="px-6 py-4 border-b border-[#EAE5F3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#C2185B]" />
            <h2 className="text-lg font-semibold text-[#171638]">
              Избранное ({wishedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#77758D] hover:bg-[#F8F6FC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {wishedProducts.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <Heart className="w-9 h-9 text-[#F2DCE6] mx-auto" />
              <p className="text-sm font-semibold text-[#171638]">Список избранного пуст</p>
              <p className="text-xs text-[#77758D]">
                Нажмите на сердечко на карточке товара, чтобы сохранить его.
              </p>
            </div>
          ) : (
            wishedProducts.map((p) => (
              <div
                key={p.id}
                className="flex gap-3 p-3 rounded-2xl border border-[#EAE5F3] bg-white"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 cursor-pointer"
                  onClick={() => {
                    onClose();
                    onSelectProduct(p);
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#77758D]">{p.brand}</p>
                  <h4 className="text-sm font-semibold text-[#171638] truncate">{p.name}</h4>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#171638] tabular-nums">
                      {p.price.toLocaleString('ru-RU')} {settings.currency}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={p.stock === 0}
                        onClick={() => addToCart(p.id, 1)}
                        className="px-3 py-1.5 rounded-lg bg-[#171638] text-white text-xs font-semibold cursor-pointer disabled:opacity-40"
                      >
                        В корзину
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.id)}
                        className="text-xs text-[#77758D] hover:text-[#DC2626] cursor-pointer"
                      >
                        Убрать
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

export function SearchModal({
  open,
  onClose,
  onSelectProduct,
}: {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (p: Product) => void;
}) {
  const { products, settings } = useApp();
  const [query, setQuery] = useState('');
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    : products.slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4">
      <div className="fixed inset-0 bg-[#171638]/45 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#EAE5F3] overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#EAE5F3]">
          <Search className="w-5 h-5 text-[#77758D]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск корейской косметики по названию или бренду..."
            className="flex-1 text-sm text-[#171638] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#77758D] hover:bg-[#F8F6FC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto divide-y divide-[#F4F0FA]">
          {matches.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectProduct(p);
              }}
              className="w-full flex items-center gap-3.5 px-4 py-3 text-left hover:bg-[#F8F6FC] transition-colors cursor-pointer"
            >
              <img
                src={p.image}
                alt={p.name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#A879F5] font-semibold">{p.brand}</p>
                <p className="text-sm font-semibold text-[#171638] truncate">{p.name}</p>
              </div>
              <span className="text-sm font-bold text-[#171638] tabular-nums shrink-0">
                {p.price.toLocaleString('ru-RU')} {settings.currency}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlogArticleModal({
  article,
  onClose,
}: {
  article: BlogArticle | null;
  onClose: () => void;
}) {
  if (!article) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#171638]/45 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#EAE5F3] max-h-[88vh] flex flex-col">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-[#171638] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="h-52 overflow-hidden shrink-0">
          <img
            src={article.image}
            alt={article.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#77758D]">
            <span className="font-semibold text-[#C2185B]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#171638]">{article.title}</h2>
          <div className="space-y-3 text-sm leading-relaxed text-[#4A4358]">
            {article.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const ORDER_STEPS: OrderStatus[] = ['Новый', 'В обработке', 'Доставляется', 'Выполнен'];

export function AccountCrmModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { setAppMode, settings, orders, customerSession, loginCustomer, logoutCustomer } = useApp();
  const [tab, setTab] = useState<'account' | 'tracking' | 'crm'>('account');

  const [name, setName] = useState('Айгерим Токтосунова');
  const [phone, setPhone] = useState('+996 555 214 890');
  const [email, setEmail] = useState('aigerim.t@gmail.com');
  const [city, setCity] = useState('Бишкек');
  const [trackQuery, setTrackQuery] = useState('#SB-1048');

  const myOrders = useMemo(() => {
    if (!customerSession) return [];
    const cleanPhone = customerSession.phone.replace(/\D/g, '');
    return orders.filter(
      (o) =>
        (customerSession.customerId && o.customerId === customerSession.customerId) ||
        (cleanPhone && o.customerPhone.replace(/\D/g, '') === cleanPhone) ||
        o.customerName.toLowerCase() === customerSession.name.toLowerCase()
    );
  }, [orders, customerSession]);

  const trackedOrder = useMemo(() => {
    const q = trackQuery.trim().toLowerCase();
    if (!q) return null;
    return (
      orders.find(
        (o) =>
          o.orderNumber.toLowerCase() === q ||
          o.trackingCode.toLowerCase() === q ||
          o.orderNumber.replace('#', '').toLowerCase() === q
      ) ?? null
    );
  }, [orders, trackQuery]);

  if (!open) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    loginCustomer({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim() || 'Бишкек',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-[#171638]/45 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#EAE5F3] space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#A879F5]" />
            <h3 className="text-lg font-semibold text-[#171638]">
              Аккаунт и отслеживание
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#77758D] hover:bg-[#F8F6FC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F8F6FC] rounded-xl border border-[#EAE5F3]">
          <button
            type="button"
            onClick={() => setTab('account')}
            className={`py-2 px-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'account' ? 'bg-white text-[#171638] shadow-xs' : 'text-[#77758D]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Кабинет</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('tracking')}
            className={`py-2 px-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'tracking' ? 'bg-white text-[#171638] shadow-xs' : 'text-[#77758D]'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Трек заказа</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('crm')}
            className={`py-2 px-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'crm' ? 'bg-[#A879F5] text-white shadow-xs' : 'text-[#77758D]'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>CRM вход</span>
          </button>
        </div>

        {tab === 'account' && (
          <>
            {!customerSession ? (
              <form onSubmit={handleLogin} className="space-y-3">
                <p className="text-xs text-[#77758D]">
                  Войдите или зарегистрируйтесь, чтобы видеть историю ваших заказов и быстрее оформлять покупки.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                      Имя *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#EAE5F3] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                      Телефон *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#EAE5F3] text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#EAE5F3] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                      Город
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#EAE5F3] text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#171638] hover:bg-[#C2185B] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Войти в личный кабинет
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FFF7FA] border border-[#F3DCE6]">
                  <div>
                    <p className="text-sm font-bold text-[#171638]">{customerSession.name}</p>
                    <p className="text-xs text-[#77758D] tabular-nums">
                      {customerSession.phone} · {customerSession.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={logoutCustomer}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2185B] hover:underline cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Выйти</span>
                  </button>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#77758D] mb-2">
                    История заказов ({myOrders.length})
                  </h4>
                  {myOrders.length === 0 ? (
                    <p className="text-xs text-[#77758D] py-4 text-center bg-[#F8F6FC] rounded-xl">
                      У вас пока нет оформленных заказов.
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-h-56 overflow-y-auto">
                      {myOrders.map((o) => (
                        <div
                          key={o.id}
                          className="p-3 rounded-xl border border-[#EAE5F3] bg-white flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#171638]">
                              {o.orderNumber}{' '}
                              <span className="text-xs font-mono text-[#77758D]">
                                ({o.trackingCode})
                              </span>
                            </p>
                            <p className="text-xs text-[#77758D]">
                              {o.createdAt.slice(0, 10)} · {o.items.length} поз. ·{' '}
                              <span className="text-[#A879F5] font-semibold">{o.status}</span>
                            </p>
                          </div>
                          <span className="text-sm font-bold text-[#171638] tabular-nums">
                            {o.total.toLocaleString('ru-RU')} {settings.currency}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {tab === 'tracking' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1.5">
                Введите номер заказа или трек-код (например #SB-1048 или SB-TRK-1046)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={trackQuery}
                  onChange={(e) => setTrackQuery(e.target.value)}
                  placeholder="#SB-1048"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#EAE5F3] text-sm font-mono"
                />
              </div>
            </div>

            {trackedOrder ? (
              <div className="p-4 rounded-2xl bg-[#F8F6FC] border border-[#EAE5F3] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#171638]">
                      {trackedOrder.orderNumber} · {trackedOrder.trackingCode}
                    </p>
                    <p className="text-xs text-[#77758D]">
                      {trackedOrder.city}, {trackedOrder.address}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-white text-xs font-semibold text-[#A879F5]">
                    {trackedOrder.status}
                  </span>
                </div>

                {trackedOrder.status !== 'Отменен' && (
                  <div className="grid grid-cols-4 gap-1.5">
                    {ORDER_STEPS.map((st, idx) => {
                      const activeIdx = ORDER_STEPS.indexOf(trackedOrder.status);
                      const reached = idx <= activeIdx;
                      return (
                        <div key={st} className="text-center space-y-1">
                          <div
                            className={`h-1.5 rounded-full ${
                              reached ? 'bg-[#A879F5]' : 'bg-[#E2DAF2]'
                            }`}
                          />
                          <p
                            className={`text-[10px] font-semibold ${
                              reached ? 'text-[#171638]' : 'text-[#9C97AD]'
                            }`}
                          >
                            {st}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="text-xs text-[#5E586F] space-y-1 pt-2 border-t border-[#EAE5F3]">
                  <p>Курьер: {trackedOrder.courierName || 'Назначается'}</p>
                  <p>
                    Оплата: {trackedOrder.paymentMethod} ({trackedOrder.paymentStatus})
                  </p>
                  <p className="font-semibold text-[#171638] tabular-nums">
                    Сумма: {trackedOrder.total.toLocaleString('ru-RU')} {settings.currency}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-6 text-center rounded-2xl bg-[#FAF8FD] border border-[#EAE5F3] space-y-1">
                <Package className="w-7 h-7 text-[#C5A6F5] mx-auto" />
                <p className="text-xs font-semibold text-[#171638]">Заказ не найден</p>
                <p className="text-[11px] text-[#77758D]">
                  Проверьте номер заказа (#SB-1048, #SB-1047, #SB-1046)
                </p>
              </div>
            )}
          </div>
        )}

        {tab === 'crm' && (
          <div className="space-y-4">
            <div className="bg-[#F8F6FC] rounded-2xl p-4 border border-[#EAE5F3] space-y-1">
              <p className="text-xs text-[#77758D]">Администратор магазина</p>
              <p className="text-base font-semibold text-[#171638]">{settings.ownerName}</p>
              <p className="text-xs text-[#77758D]">{settings.ownerEmail}</p>
            </div>

            <div className="space-y-2 text-xs text-[#4A4358]">
              <p className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#20A464]" />
                <span>Всего заказов в системе: {orders.length}</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#A879F5]" />
                <span>Полный доступ ко всем 8 разделам SEOUL BEAUTY CRM и ролям (RBAC)</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                setAppMode('crm');
              }}
              className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#A879F5] to-[#8C65E8] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md shadow-[#A879F5]/25 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Войти в SEOUL BEAUTY CRM</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
