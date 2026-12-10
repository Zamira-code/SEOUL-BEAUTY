import React, { useMemo, useState } from 'react';
import { Plus, Search, UserCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Customer, CustomerSegment, SalesChannel } from '../../types';

const SEGMENT_STYLE: Record<CustomerSegment, string> = {
  VIP: 'bg-[#FAF2E8] text-[#1B2D4F]',
  Постоянный: 'bg-[#E8F8F0] text-[#20A464]',
  Новый: 'bg-[#EEF4FD] text-[#3B82F6]',
};

export function CrmCustomers() {
  const { customers, orders, settings, addCustomer, updateCustomer } = useApp();
  const [segment, setSegment] = useState<CustomerSegment | 'Все'>('Все');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Customer | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [addOpen, setAddOpen] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+996 ');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Бишкек');
  const [skinType, setSkinType] = useState('Комбинированная');
  const [channel, setChannel] = useState<SalesChannel>('Instagram');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter((c) => {
      const segOk = segment === 'Все' || c.segment === segment;
      const qOk =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q);
      return segOk && qOk;
    });
  }, [customers, segment, query]);

  const customerOrders = useMemo(() => {
    if (!selected) return [];
    return orders.filter(
      (o) => o.customerId === selected.id || o.customerName === selected.name
    );
  }, [selected, orders]);

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCustomer({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || 'client@seoulbeauty.kg',
      city: city.trim(),
      segment: 'Новый',
      skinType,
      ordersCount: 0,
      totalSpent: 0,
      lastOrderDate: new Date().toISOString().slice(0, 10),
      notes: 'Добавлен вручную в CRM',
      channel,
    });
    setAddOpen(false);
    setName('');
    setEmail('');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
        <div className="flex flex-wrap items-center gap-2">
          {(['Все', 'VIP', 'Постоянный', 'Новый'] as const).map((seg) => (
            <button
              key={seg}
              type="button"
              onClick={() => setSegment(seg)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                segment === seg
                  ? 'bg-[#1B2D4F] text-white'
                  : 'bg-[#FDF8F1] text-[#5E586F] hover:bg-[#FAF2E8]'
              }`}
            >
              {seg}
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
              placeholder="Имя, телефон или город..."
              className="pl-9 pr-3 py-2 rounded-xl border border-[#EFE4D6] text-sm focus:outline-none focus:border-[#D49A3A]"
            />
          </div>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#14223D] to-[#233860] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Добавить клиента</span>
          </button>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EFE4D6] bg-[#FDF8F1] text-xs font-semibold text-[#6B6670]">
                <th className="py-3.5 px-5">Клиент</th>
                <th className="py-3.5 px-4">Город</th>
                <th className="py-3.5 px-4">Сегмент</th>
                <th className="py-3.5 px-4">Тип кожи</th>
                <th className="py-3.5 px-4 text-right">Заказов</th>
                <th className="py-3.5 px-5 text-right">Сумма (LTV)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF2E8] text-sm">
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => {
                    setSelected(c);
                    setNotesDraft(c.notes);
                  }}
                  className="hover:bg-[#FDF8F1] cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-5">
                    <p className="font-semibold text-[#13203A]">{c.name}</p>
                    <p className="text-xs text-[#6B6670] tabular-nums">{c.phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5E586F]">{c.city}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                        SEGMENT_STYLE[c.segment]
                      }`}
                    >
                      {c.segment}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5E586F]">{c.skinType}</td>
                  <td className="py-3.5 px-4 text-right font-semibold tabular-nums">
                    {c.ordersCount}
                  </td>
                  <td className="py-3.5 px-5 text-right font-bold text-[#13203A] tabular-nums">
                    {c.totalSpent.toLocaleString('ru-RU')} {settings.currency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Profile Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#13203A]/40 backdrop-blur-xs"
            onClick={() => setSelected(null)}
          />
          <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#EFE4D6]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FAF2E8] text-[#C9973E] flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#13203A]">{selected.name}</h3>
                    <p className="text-xs text-[#6B6670]">{selected.city} · {selected.channel}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6670]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#FDF8F1] rounded-2xl p-4 border border-[#EFE4D6] space-y-2 text-xs transition-all duration-200 hover:border-[#D49A3A]/70 hover:shadow-[0_10px_24px_-12px_rgba(201,151,62,0.22)]">
                <div className="flex justify-between">
                  <span className="text-[#6B6670]">Телефон</span>
                  <span className="font-semibold text-[#13203A] tabular-nums">{selected.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6670]">Тип кожи</span>
                  <span className="font-semibold text-[#13203A]">{selected.skinType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6670]">Общие покупки</span>
                  <span className="font-bold text-[#13203A] tabular-nums">
                    {selected.totalSpent.toLocaleString('ru-RU')} {settings.currency}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1.5">
                  Заметки менеджера
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm focus:outline-none focus:border-[#D49A3A]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const updated = { ...selected, notes: notesDraft };
                    updateCustomer(updated);
                    setSelected(updated);
                  }}
                  className="mt-2 px-4 py-2 rounded-xl bg-[#FAF2E8] hover:bg-[#F2E4CE] text-xs font-semibold text-[#13203A] cursor-pointer"
                >
                  Сохранить заметку
                </button>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B6670]">
                  История заказов ({customerOrders.length})
                </h4>
                {customerOrders.length === 0 ? (
                  <p className="text-xs text-[#6B6670]">Заказы не зафиксированы</p>
                ) : (
                  customerOrders.map((o) => (
                    <div
                      key={o.id}
                      className="p-3 rounded-xl border border-[#EFE4D6] flex items-center justify-between text-xs transition-all duration-200 hover:border-[#D49A3A]/70 hover:bg-[#FDF8F1]"
                    >
                      <div>
                        <p className="font-mono font-semibold text-[#13203A]">{o.orderNumber}</p>
                        <p className="text-[#6B6670]">{o.createdAt.slice(0, 10)} · {o.status}</p>
                      </div>
                      <span className="font-bold text-[#13203A] tabular-nums">
                        {o.total.toLocaleString('ru-RU')} {settings.currency}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Add Customer Modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#13203A]/40 backdrop-blur-xs"
            onClick={() => setAddOpen(false)}
          />
          <form
            onSubmit={handleAddCustomer}
            className="relative z-10 w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-[#EFE4D6] space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#13203A]">Новый клиент</h3>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6670]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">ФИО *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Телефон *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Город</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Тип кожи</label>
                <input
                  type="text"
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Канал</label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value as SalesChannel)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white"
                >
                  <option value="Instagram">Instagram</option>
                  <option value="Telegram">Telegram</option>
                  <option value="Онлайн">Онлайн</option>
                  <option value="Другое">Другое</option>
                </select>
              </div>
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#EFE4D6] text-xs font-semibold"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-semibold cursor-pointer"
              >
                Сохранить
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
