import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Instagram,
  LayoutDashboard,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BLOG_ARTICLES, FAQ_ITEMS, KOREAN_BRANDS } from '../../data/seedData';
import { BlogArticle } from '../../types';
import { LotusLogo } from './LotusLogo';

interface EditorialSectionsProps {
  onSelectBrand: (brand: string) => void;
  onSelectArticle: (article: BlogArticle) => void;
}

export function EditorialSections({
  onSelectBrand,
  onSelectArticle,
}: EditorialSectionsProps) {
  const { promoCodes, settings, setAppMode } = useApp();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const activePromos = promoCodes.filter((p) => p.active);

  const handleCopyPromo = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <>
      {/* Promotions / Monthly Deals */}
      <section id="promotions" className="py-14 bg-white border-y border-[#F2E4EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#C2185B] mb-2">
                Акции и предложения месяца
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#171638] text-balance">
                Промокоды на любимый корейский уход
              </h2>
            </div>
            <p className="text-sm text-[#77758D] max-w-md">
              Применяйте промокоды в корзине при оформлении заказа — все скидки синхронизируются с SEOUL BEAUTY CRM.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activePromos.slice(0, 3).map((promo) => (
              <div
                key={promo.id}
                className="rounded-2xl bg-[#FFF7FA] border border-[#F3DCE6] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#77758D] mb-3">
                    <span>Действует до {promo.expiresAt}</span>
                    <span className="font-mono font-semibold text-[#C2185B]">
                      −{promo.discountPercent}%
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#171638] mb-2">
                    {promo.title}
                  </h3>
                  <p className="text-sm text-[#77758D]">
                    При заказе от {promo.minOrderAmount.toLocaleString('ru-RU')} {settings.currency}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F3DCE6] flex items-center justify-between gap-3">
                  <span className="font-mono text-sm font-semibold tracking-wider text-[#171638]">
                    {promo.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPromo(promo.code)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EAE5F3] hover:border-[#C2185B] text-xs font-semibold text-[#171638] transition-colors cursor-pointer"
                  >
                    {copiedCode === promo.code ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#20A464]" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#C2185B]" />
                        <span>Скопировать</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Korean Brands Directory */}
      <section id="brands" className="py-14 bg-[#FFF9FB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C2185B] mb-2">
              Официальные поставки
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171638]">
              Корейские бренды в нашем каталоге
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {KOREAN_BRANDS.map((brand) => (
              <button
                key={brand.name}
                type="button"
                onClick={() => onSelectBrand(brand.name)}
                className="group text-left bg-white rounded-2xl border border-[#F1E6EC] hover:border-[#C2185B] p-5 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif text-lg font-semibold text-[#171638] group-hover:text-[#C2185B] transition-colors">
                    {brand.name}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#9C97AD] group-hover:text-[#C2185B] transition-colors" />
                </div>
                <p className="text-xs text-[#77758D] mb-1">{brand.origin}</p>
                <p className="text-xs text-[#4A4358] line-clamp-2">{brand.specialty}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* K-Beauty Blog */}
      <section id="blog" className="py-14 bg-white border-t border-[#F2E4EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C2185B] mb-2">
              Блог об уходе
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171638]">
              Гид по корейской системе ухода
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="group bg-[#FFF9FB] rounded-2xl border border-[#F1E6EC] overflow-hidden cursor-pointer hover:shadow-md transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F7EDF2]">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#77758D] mb-2">
                    <span className="font-semibold text-[#C2185B]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#171638] group-hover:text-[#C2185B] transition-colors mb-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#5E586F] line-clamp-2">{article.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About & Delivery + Testimonials */}
      <section id="about" className="py-14 bg-[#F8F6FC] border-t border-[#EAE5F3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A879F5]">
                О магазине {settings.storeName}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#171638] text-balance">
                Прямые поставки сертифицированной косметики из Сеула
              </h2>
              <p className="text-sm leading-relaxed text-[#5E586F]">
                Мы отбираем оригинальные бестселлеры Anua, COSRX, SKIN1004, Round Lab и Mixsoon напрямую у официальных дистрибьюторов в Южной Корее. Каждая партия проверяется по батч-кодам и хранится с соблюдением температурного режима.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white rounded-2xl p-4 border border-[#EAE5F3]">
                  <Truck className="w-5 h-5 text-[#C2185B] mb-2" />
                  <h3 className="text-sm font-semibold text-[#171638] mb-1">
                    Доставка за 2 часа
                  </h3>
                  <p className="text-xs text-[#77758D]">
                    По Бишкеку день-в-день. Бесплатно от {settings.freeDeliveryThreshold.toLocaleString('ru-RU')} {settings.currency}.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-[#EAE5F3]">
                  <ShieldCheck className="w-5 h-5 text-[#A879F5] mb-2" />
                  <h3 className="text-sm font-semibold text-[#171638] mb-1">
                    Оплата и гарантия
                  </h3>
                  <p className="text-xs text-[#77758D]">
                    MBank, Элсом, карты Visa/Элкарт или наличными курьеру при получении.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-[#EAE5F3]">
                <div className="flex items-center gap-1 text-[#C2185B] mb-3">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-semibold">Отзыв клиента · Бишкек</span>
                </div>
                <p className="text-sm text-[#171638] leading-relaxed mb-4">
                  «Заказывала тонер Anua 77% и крем Round Lab — привезли через полтора часа в красивой упаковке с пробниками. Кожа перестала шелушиться уже через неделю.»
                </p>
                <p className="text-xs font-semibold text-[#171638]">Айгерим Токтосунова</p>
                <p className="text-xs text-[#77758D]">Постоянный клиент · 9 заказов</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#EAE5F3]">
                <div className="flex items-center gap-1 text-[#A879F5] mb-3">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-semibold">Отзыв клиента · Ош</span>
                </div>
                <p className="text-sm text-[#171638] leading-relaxed mb-4">
                  «Очень удобно, что менеджеры подбирают уход под тип кожи и сразу видно наличие. Набор "Стеклянная кожа" — лучший подарок самой себе.»
                </p>
                <p className="text-xs font-semibold text-[#171638]">Элина Курманбекова</p>
                <p className="text-xs text-[#77758D]">Клиент из Оша · Доставка СДЭК</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-14 bg-white border-t border-[#F2E4EB]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-8">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C2185B] mb-2">
              Частые вопросы
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171638]">
              FAQ для наших покупателей
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#EAE5F3] bg-[#FFF9FB] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#171638]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#77758D] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#C2185B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#5E586F] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contacts & Footer */}
      <footer id="contacts" className="bg-[#171638] text-white pt-14 pb-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <LotusLogo variant="crm" className="w-8 h-8" />
                <span className="font-serif text-xl font-semibold tracking-tight">
                  {settings.storeName}
                </span>
              </div>
              <p className="text-sm text-white/70 max-w-md">
                Корейская косметика для здоровой и сияющей кожи. Магазин и интегрированная система управления продажами SEOUL BEAUTY CRM.
              </p>
              <button
                type="button"
                onClick={() => setAppMode('crm')}
                className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 rounded-xl bg-[#A879F5] hover:bg-[#9562ED] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Перейти в SEOUL BEAUTY CRM</span>
              </button>
            </div>

            <div className="space-y-2.5 text-sm">
              <h4 className="font-semibold text-white mb-3">Контакты</h4>
              <p className="flex items-center gap-2 text-white/75">
                <Phone className="w-4 h-4 text-[#C5A6F5]" />
                <span className="tabular-nums">{settings.phone}</span>
              </p>
              <p className="flex items-start gap-2 text-white/75">
                <MapPin className="w-4 h-4 text-[#C5A6F5] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <h4 className="font-semibold text-white mb-3">Мы в соцсетях</h4>
              <p className="flex items-center gap-2 text-white/75">
                <Instagram className="w-4 h-4 text-[#C5A6F5]" />
                <span>{settings.instagram}</span>
              </p>
              <p className="flex items-center gap-2 text-white/75">
                <Send className="w-4 h-4 text-[#C5A6F5]" />
                <span>{settings.telegram}</span>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
            <span>© 2026 {settings.storeName}. Все права защищены.</span>
            <span>Бишкек · Сеул · Оригинальная косметика</span>
          </div>
        </div>
      </footer>
    </>
  );
}
