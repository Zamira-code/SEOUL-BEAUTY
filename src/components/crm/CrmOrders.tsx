import React, { useMemo, useState } from 'react';
import { CreditCard, Eye, Plus, Search, Truck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Order, OrderStatus, SalesChannel } from '../../types';

const STATUSES: (OrderStatus | 'Все')[] = [
  'Все',
  'Новый',
  'В обработке',
  'Доставляется',
  'Выполнен',
  'Отменен',
];

const STATUS_STYLE: Record<OrderStatus, string> = {
  Новый: 'bg-[#FAF2E8] text-[#1B2D4F]',
  'В обработке': 'bg-[#EEF4FD] text-[#3B82F6]',
  Доставляется: 'bg-[#FEF3C7] text-[#B45309]',
  Выполнен: 'bg-[#E8F8F0] text-[#20A464]',
  Отменен: 'bg-[#FEE2E2] text-[#DC2626]',
};

export function CrmOrders() {
  const {
    orders,
    products,
    customers,
    settings,
    updateOrderStatus,
    updateOrderPaymentStatus,
    createManualOrder,
  } = useApp();

  const [subTab, setSubTab] = useState<'orders' | 'delivery' | 'payments'>('orders');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'Все'>('Все');
  const [channelFilter, setChannelFilter] = useState<SalesChannel | 'Все'>('Все');
  const [query, setQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newModalOpen, setNewModalOpen] = useState(false);

  const [mCustomerName, setMCustomerName] = useState('');
  const [mPhone, setMPhone] = useState('+996 ');
  const [mCity, setMCity] = useState('Бишкек');
  const [mAddress, setMAddress] = useState('');
  const [mChannel, setMChannel] = useState<SalesChannel>('Instagram');
  const [mPayment, setMPayment] = useState<Order['paymentMethod']>('Элсом / MBank');
  const [mProductId, setMProductId] = useState(products[0]?.id ?? '');
  const [mQty, setMQty] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      const sOk = statusFilter === 'Все' || o.status === statusFilter;
      const cOk = channelFilter === 'Все' || o.channel === channelFilter;
      const qOk =
        !q ||
        o.orderNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.trackingCode.toLowerCase().includes(q) ||
        o.customerPhone.toLowerCase().includes(q);
      return sOk && cOk && qOk;
    });
  }, [orders, statusFilter, channelFilter, query]);

  const paidTotal = useMemo(
    () =>
      orders
        .filter((o) => o.paymentStatus === 'Оплачен')
        .reduce((s, o) => s + o.total, 0),
    [orders]
  );

  const handleCreateManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mCustomerName.trim() || !mProductId) return;
    createManualOrder({
      customerName: mCustomerName.trim(),
      customerPhone: mPhone.trim(),
      city: mCity.trim(),
      address: mAddress.trim() || 'Самовывоз / уточнить',
      channel: mChannel,
      paymentMethod: mPayment,
      items: [{ productId: mProductId, quantity: mQty }],
      discountAmount: 0,
    });
    setNewModalOpen(false);
    setMCustomerName('');
    setMAddress('');
    setMQty(1);
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation: Заказы | Доставка | Оплаты */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-xl border border-[#EFE4D6] transition-all duration-200 hover:border-[#D49A3A]/60 hover:shadow-[0_10px_24px_-12px_rgba(201,151,62,0.22)]">
          <button
            type="button"
            onClick={() => setSubTab('orders')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'orders' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            Все заказы ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('delivery')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'delivery' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Доставка</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('payments')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'payments' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Оплаты</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setNewModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#14223D] to-[#233860] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Создать заказ</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
        <div className="flex flex-wrap items-center gap-2">
          {STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#1B2D4F] text-white'
                  : 'bg-[#FDF8F1] text-[#5E586F] hover:bg-[#FAF2E8]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6B6670] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Заказ, трек-код или клиент..."
              className="pl-9 pr-3 py-2 rounded-xl border border-[#EFE4D6] text-sm focus:outline-none focus:border-[#D49A3A]"
            />
          </div>

          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value as SalesChannel | 'Все')}
            className="px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white focus:outline-none"
          >
            <option value="Все">Все каналы</option>
            <option value="Онлайн">Онлайн</option>
            <option value="Instagram">Instagram</option>
            <option value="Telegram">Telegram</option>
            <option value="Другое">Другое</option>
          </select>
        </div>
      </div>

      {/* Sub-tab 1: Main Orders Table */}
      {subTab === 'orders' && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFE4D6] bg-[#FDF8F1] text-xs font-semibold text-[#6B6670]">
                  <th className="py-3.5 px-5">Заказ</th>
                  <th className="py-3.5 px-4">Клиент</th>
                  <th className="py-3.5 px-4">Канал</th>
                  <th className="py-3.5 px-4">Дата</th>
                  <th className="py-3.5 px-4">Статус</th>
                  <th className="py-3.5 px-4 text-right">Сумма</th>
                  <th className="py-3.5 px-5 text-right">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF2E8] text-sm">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FDF8F1] transition-colors">
                    <td className="py-3.5 px-5 font-mono text-xs font-semibold text-[#13203A]">
                      {order.orderNumber}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#13203A]">{order.customerName}</p>
                      <p className="text-xs text-[#6B6670] tabular-nums">{order.customerPhone}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5E586F]">{order.channel}</td>
                    <td className="py-3.5 px-4 text-xs text-[#6B6670] tabular-nums">
                      {order.createdAt.slice(0, 10)}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold focus:outline-none cursor-pointer ${
                          STATUS_STYLE[order.status]
                        }`}
                      >
                        {STATUSES.filter((s): s is OrderStatus => s !== 'Все').map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#13203A] tabular-nums">
                      {order.total.toLocaleString('ru-RU')} {settings.currency}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF2E8] hover:bg-[#F2E4CE] text-xs font-semibold text-[#13203A] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#C9973E]" />
                        <span>Детали</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub-tab 2: Delivery & Logistics */}
      {subTab === 'delivery' && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFE4D6] bg-[#FDF8F1] text-xs font-semibold text-[#6B6670]">
                  <th className="py-3.5 px-5">Заказ / Трек-код</th>
                  <th className="py-3.5 px-4">Получатель и адрес</th>
                  <th className="py-3.5 px-4">Курьер / Служба</th>
                  <th className="py-3.5 px-5 text-right">Этап доставки</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF2E8] text-sm">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FDF8F1] transition-colors">
                    <td className="py-3.5 px-5">
                      <p className="font-mono text-xs font-bold text-[#13203A]">
                        {order.orderNumber}
                      </p>
                      <p className="font-mono text-xs text-[#C9973E]">{order.trackingCode}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#13203A]">{order.customerName}</p>
                      <p className="text-xs text-[#6B6670]">
                        {order.city}, {order.address}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5E586F]">{order.courierName}</td>
                    <td className="py-3.5 px-5 text-right">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                          STATUS_STYLE[order.status]
                        }`}
                      >
                        {STATUSES.filter((s): s is OrderStatus => s !== 'Все').map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub-tab 3: Payments Ledger */}
      {subTab === 'payments' && (
        <div className="space-y-4">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 flex items-center justify-between transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <div>
              <p className="text-xs text-[#6B6670]">Подтвержденные оплаты по текущим заказам</p>
              <p className="text-2xl font-bold text-[#20A464] tabular-nums">
                {paidTotal.toLocaleString('ru-RU')} {settings.currency}
              </p>
            </div>
            <span className="text-xs text-[#6B6670]">
              Нажмите на статус, чтобы отметить получение оплаты
            </span>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFE4D6] bg-[#FDF8F1] text-xs font-semibold text-[#6B6670]">
                    <th className="py-3.5 px-5">Заказ</th>
                    <th className="py-3.5 px-4">Клиент</th>
                    <th className="py-3.5 px-4">Метод оплаты</th>
                    <th className="py-3.5 px-4 text-right">Сумма</th>
                    <th className="py-3.5 px-5 text-right">Статус оплаты</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF2E8] text-sm">
                  {filtered.map((order) => (
                    <tr key={order.id} className="hover:bg-[#FDF8F1] transition-colors">
                      <td className="py-3.5 px-5 font-mono text-xs font-bold text-[#13203A]">
                        {order.orderNumber}
                      </td>
                      <td className="py-3.5 px-4 text-sm font-medium text-[#13203A]">
                        {order.customerName}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5E586F]">{order.paymentMethod}</td>
                      <td className="py-3.5 px-4 text-right font-bold tabular-nums">
                        {order.total.toLocaleString('ru-RU')} {settings.currency}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            updateOrderPaymentStatus(
                              order.id,
                              order.paymentStatus === 'Оплачен'
                                ? 'Ожидает оплаты'
                                : 'Оплачен'
                            )
                          }
                          className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                            order.paymentStatus === 'Оплачен'
                              ? 'bg-[#E8F8F0] text-[#20A464]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                          }`}
                        >
                          {order.paymentStatus}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Order Detail Drawer */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#13203A]/40 backdrop-blur-xs"
            onClick={() => setSelectedOrder(null)}
          />
          <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#EFE4D6]">
                <div>
                  <p className="text-xs text-[#6B6670]">Детали заказа</p>
                  <h3 className="text-lg font-bold text-[#13203A] font-mono">
                    {selectedOrder.orderNumber}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6670] hover:bg-[#FDF8F1] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#FDF8F1] rounded-2xl p-4 border border-[#EFE4D6] space-y-1.5 text-sm">
                <p className="font-semibold text-[#13203A]">{selectedOrder.customerName}</p>
                <p className="text-xs text-[#6B6670] tabular-nums">
                  {selectedOrder.customerPhone}
                </p>
                <p className="text-xs text-[#5E586F]">
                  {selectedOrder.city}, {selectedOrder.address}
                </p>
                <p className="text-xs text-[#6B6670]">
                  Трек: <span className="font-mono">{selectedOrder.trackingCode}</span> ·{' '}
                  {selectedOrder.paymentMethod} ({selectedOrder.paymentStatus})
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B6670]">
                  Состав заказа
                </h4>
                {selectedOrder.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-[#EFE4D6]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#13203A] truncate">
                        {item.productName}
                      </p>
                      <p className="text-xs text-[#6B6670] tabular-nums">
                        {item.variantLabel ? `${item.variantLabel} · ` : ''}
                        {item.quantity} × {item.price.toLocaleString('ru-RU')} {settings.currency}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#13203A] tabular-nums shrink-0">
                      {(item.price * item.quantity).toLocaleString('ru-RU')} {settings.currency}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFE4D6] space-y-2 text-sm">
              <div className="flex justify-between text-[#6B6670]">
                <span>Подытог</span>
                <span className="tabular-nums">
                  {selectedOrder.subtotal.toLocaleString('ru-RU')} {settings.currency}
                </span>
              </div>
              {selectedOrder.discountAmount > 0 && (
                <div className="flex justify-between text-[#20A464]">
                  <span>Скидка</span>
                  <span className="tabular-nums">
                    −{selectedOrder.discountAmount.toLocaleString('ru-RU')} {settings.currency}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#13203A]">
                <span>Итого</span>
                <span className="tabular-nums">
                  {selectedOrder.total.toLocaleString('ru-RU')} {settings.currency}
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Manual Order Modal */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#13203A]/40 backdrop-blur-xs"
            onClick={() => setNewModalOpen(false)}
          />
          <form
            onSubmit={handleCreateManual}
            className="relative z-10 w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-[#EFE4D6] space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#13203A]">Создать ручной заказ</h3>
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6670]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                  Имя клиента *
                </label>
                <input
                  type="text"
                  required
                  list="crm-customers-list"
                  value={mCustomerName}
                  onChange={(e) => setMCustomerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
                <datalist id="crm-customers-list">
                  {customers.map((c) => (
                    <option key={c.id} value={c.name} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                  Телефон *
                </label>
                <input
                  type="tel"
                  required
                  value={mPhone}
                  onChange={(e) => setMPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Город</label>
                <input
                  type="text"
                  value={mCity}
                  onChange={(e) => setMCity(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Адрес</label>
                <input
                  type="text"
                  value={mAddress}
                  onChange={(e) => setMAddress(e.target.value)}
                  placeholder="Улица, дом"
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                  Канал продаж
                </label>
                <select
                  value={mChannel}
                  onChange={(e) => setMChannel(e.target.value as SalesChannel)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white"
                >
                  <option value="Instagram">Instagram</option>
                  <option value="Telegram">Telegram</option>
                  <option value="Онлайн">Онлайн</option>
                  <option value="Другое">Другое</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Оплата</label>
                <select
                  value={mPayment}
                  onChange={(e) => setMPayment(e.target.value as Order['paymentMethod'])}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white"
                >
                  <option value="Элсом / MBank">Элсом / MBank</option>
                  <option value="Карта">Карта</option>
                  <option value="Наличные курьеру">Наличные курьеру</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Товар</label>
                <select
                  value={mProductId}
                  onChange={(e) => setMProductId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.price} {settings.currency})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Кол-во</label>
                <input
                  type="number"
                  min={1}
                  value={mQty}
                  onChange={(e) => setMQty(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-[#EFE4D6] text-xs font-semibold"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#1B2D4F] text-white text-xs font-semibold cursor-pointer"
              >
                Создать заказ
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
