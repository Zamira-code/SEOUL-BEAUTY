import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Order } from '../../types';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const {
    cart,
    products,
    promoCodes,
    settings,
    customerSession,
    updateCartQuantity,
    removeFromCart,
    placeStorefrontOrder,
    setAppMode,
    setCrmPage,
  } = useApp();

  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');

  const [customerName, setCustomerName] = useState(customerSession?.name ?? '');
  const [customerPhone, setCustomerPhone] = useState(customerSession?.phone ?? '+996 ');
  const [email, setEmail] = useState(customerSession?.email ?? '');
  const [city, setCity] = useState(customerSession?.city ?? 'Бишкек');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<Order['paymentMethod']>('Элсом / MBank');
  const [note, setNote] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const cartItems = useMemo(() => {
    return cart
      .map((ci) => {
        const product = products.find((p) => p.id === ci.productId);
        if (!product) return null;
        const unitPrice = ci.unitPrice ?? product.price;
        return { ...ci, product, unitPrice };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart, products]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const activePromo = useMemo(() => {
    if (!appliedPromoCode) return undefined;
    return promoCodes.find(
      (p) =>
        p.active &&
        p.code.toUpperCase() === appliedPromoCode.toUpperCase() &&
        subtotal >= p.minOrderAmount &&
        p.usageCount < p.maxUsage
    );
  }, [appliedPromoCode, promoCodes, subtotal]);

  const discountAmount = activePromo
    ? Math.round((subtotal * activePromo.discountPercent) / 100)
    : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const deliveryFee =
    afterDiscount === 0 || afterDiscount >= settings.freeDeliveryThreshold
      ? 0
      : settings.deliveryFee;
  const total = afterDiscount + deliveryFee;
  const remainingForFree = Math.max(0, settings.freeDeliveryThreshold - afterDiscount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const found = promoCodes.find((p) => p.code.toUpperCase() === code && p.active);
    if (!found) {
      setPromoError('Промокод не найден или неактивен');
      setAppliedPromoCode('');
      return;
    }
    if (subtotal < found.minOrderAmount) {
      setPromoError(
        `Минимальная сумма заказа для ${found.code} — ${found.minOrderAmount.toLocaleString('ru-RU')} ${settings.currency}`
      );
      setAppliedPromoCode('');
      return;
    }
    setPromoError('');
    setAppliedPromoCode(found.code);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !address.trim()) return;
    const order = placeStorefrontOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      email: email.trim(),
      city: city.trim(),
      address: address.trim(),
      paymentMethod,
      channel: 'Онлайн',
      promoCode: activePromo?.code,
      note: note.trim() || undefined,
    });
    setConfirmedOrder(order);
    setStep('confirmed');
    setAppliedPromoCode('');
    setPromoInput('');
  };

  const handleResetAndClose = () => {
    setStep('cart');
    setConfirmedOrder(null);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#171638]/40 backdrop-blur-xs"
        onClick={handleResetAndClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#EAE5F3] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C2185B]" />
            <h2 className="text-lg font-semibold text-[#171638]">
              {step === 'cart' && `Корзина (${cartItems.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Оформление заказа'}
              {step === 'confirmed' && 'Заказ подтвержден'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Закрыть"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#77758D] hover:bg-[#F8F6FC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#E8F8F0] text-[#20A464] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#20A464] mb-1">
                  Заказ принят и синхронизирован с CRM
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#171638]">
                  Заказ {confirmedOrder.orderNumber}
                </h3>
                <p className="text-sm text-[#77758D] mt-1">
                  Мы уже начали сборку по адресу: {confirmedOrder.city}, {confirmedOrder.address}
                </p>
              </div>

              <div className="bg-[#F8F6FC] rounded-2xl p-4 text-left border border-[#EAE5F3] space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#77758D]">Трек-код</span>
                  <span className="font-mono font-semibold text-[#A879F5]">
                    {confirmedOrder.trackingCode}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#77758D]">Получатель</span>
                  <span className="font-medium text-[#171638]">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#77758D]">Оплата</span>
                  <span className="font-medium text-[#171638]">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#EAE5F3]">
                  <span className="font-semibold text-[#171638]">Итого к оплате</span>
                  <span className="font-bold text-[#171638] tabular-nums">
                    {confirmedOrder.total.toLocaleString('ru-RU')} {settings.currency}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    handleResetAndClose();
                    setCrmPage('orders');
                    setAppMode('crm');
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#A879F5] hover:bg-[#9562ED] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Посмотреть заказ в SEOUL BEAUTY CRM
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full py-3 px-4 rounded-xl border border-[#EAE5F3] text-sm font-semibold text-[#171638] hover:bg-[#F8F6FC] cursor-pointer"
                >
                  Продолжить покупки
                </button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#C5A6F5] mx-auto" />
              <h3 className="text-base font-semibold text-[#171638]">Ваша корзина пуста</h3>
              <p className="text-sm text-[#77758D]">
                Добавьте любимые корейские средства из каталога.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-2 px-5 py-2.5 rounded-full bg-[#171638] text-white text-sm font-semibold cursor-pointer"
              >
                Перейти в каталог
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free Delivery Indicator */}
              <div className="bg-[#FFF7FA] border border-[#F3DCE6] rounded-xl p-3.5 text-xs">
                {remainingForFree === 0 ? (
                  <p className="font-semibold text-[#20A464]">
                    Бесплатная доставка активирована!
                  </p>
                ) : (
                  <p className="text-[#4A4358]">
                    До бесплатной доставки осталось{' '}
                    <span className="font-semibold text-[#C2185B] tabular-nums">
                      {remainingForFree.toLocaleString('ru-RU')} {settings.currency}
                    </span>
                  </p>
                )}
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                {cartItems.map(({ product, quantity, variantLabel, unitPrice }) => (
                  <div
                    key={`${product.id}-${variantLabel ?? ''}`}
                    className="flex gap-3.5 p-3 rounded-2xl border border-[#EAE5F3] bg-white"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover bg-[#FBF4F7] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#77758D]">
                        {product.brand}
                        {variantLabel ? ` · ${variantLabel}` : ''}
                      </p>
                      <h4 className="text-sm font-semibold text-[#171638] truncate">
                        {product.name}
                      </h4>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#EAE5F3] rounded-lg">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(product.id, quantity - 1, variantLabel)
                            }
                            aria-label="Уменьшить количество"
                            className="w-7 h-7 flex items-center justify-center text-[#4A4358] hover:bg-[#F8F6FC] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(product.id, quantity + 1, variantLabel)
                            }
                            aria-label="Увеличить количество"
                            className="w-7 h-7 flex items-center justify-center text-[#4A4358] hover:bg-[#F8F6FC] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#171638] tabular-nums">
                            {(unitPrice * quantity).toLocaleString('ru-RU')} {settings.currency}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id, variantLabel)}
                            aria-label="Удалить товар"
                            className="text-[#9C97AD] hover:text-[#DC2626] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Input */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-[#4A4358] mb-1.5">
                  Промокод (например SEOUL15 или WELCOME10)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-[#9C97AD] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Введите код..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#EAE5F3] text-sm uppercase focus:outline-none focus:border-[#A879F5]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2.5 rounded-xl bg-[#F0EBFA] hover:bg-[#E5DCFA] text-[#171638] text-xs font-semibold cursor-pointer"
                  >
                    Применить
                  </button>
                </div>
                {promoError && <p className="text-xs text-[#DC2626] mt-1.5">{promoError}</p>}
                {activePromo && (
                  <p className="text-xs text-[#20A464] font-medium mt-1.5">
                    Применен промокод {activePromo.code} (−{activePromo.discountPercent}%)
                  </p>
                )}
              </div>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A4358] mb-1">
                  Имя и фамилия *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Например: Айгерим Асанова"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE5F3] text-sm focus:outline-none focus:border-[#C2185B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A4358] mb-1">
                    Телефон *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+996 555 000 000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE5F3] text-sm focus:outline-none focus:border-[#C2185B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4358] mb-1">
                    Город *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE5F3] text-sm focus:outline-none focus:border-[#C2185B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4358] mb-1">
                  Email (необязательно)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE5F3] text-sm focus:outline-none focus:border-[#C2185B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4358] mb-1">
                  Адрес доставки *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Улица, дом, квартира / офис"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE5F3] text-sm focus:outline-none focus:border-[#C2185B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4358] mb-1">
                  Способ оплаты
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as Order['paymentMethod'])}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE5F3] text-sm bg-white focus:outline-none focus:border-[#C2185B]"
                >
                  <option value="Элсом / MBank">Элсом / MBank (перевод по QR)</option>
                  <option value="Карта">Банковская карта Visa / Элкарт</option>
                  <option value="Наличные курьеру">Наличные курьеру при получении</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4358] mb-1">
                  Комментарий к заказу
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Удобное время доставки или пожелания"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EAE5F3] text-sm focus:outline-none focus:border-[#C2185B]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer Totals */}
        {cartItems.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-[#EAE5F3] bg-[#FAF8FD] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#77758D]">
                <span>Товары</span>
                <span className="tabular-nums">
                  {subtotal.toLocaleString('ru-RU')} {settings.currency}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#20A464] font-medium">
                  <span>Скидка ({activePromo?.code})</span>
                  <span className="tabular-nums">
                    −{discountAmount.toLocaleString('ru-RU')} {settings.currency}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#77758D]">
                <span>Доставка</span>
                <span className="tabular-nums">
                  {deliveryFee === 0
                    ? 'Бесплатно'
                    : `${deliveryFee.toLocaleString('ru-RU')} ${settings.currency}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#171638] pt-2 border-t border-[#EAE5F3]">
                <span>Итого</span>
                <span className="tabular-nums">
                  {total.toLocaleString('ru-RU')} {settings.currency}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 px-5 rounded-xl bg-[#D81B60] hover:bg-[#B81450] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Оформить заказ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3.5 rounded-xl border border-[#EAE5F3] bg-white text-sm font-semibold text-[#171638] cursor-pointer"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#D81B60] hover:bg-[#B81450] text-white text-sm font-semibold cursor-pointer"
                >
                  Подтвердить заказ
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
