import React, { useState } from 'react';
import { Megaphone, Plus, Power, Tag, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function CrmMarketing() {
  const { promoCodes, campaigns, settings, addPromoCode, togglePromoStatus } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [discountPercent, setDiscountPercent] = useState(15);
  const [minOrderAmount, setMinOrderAmount] = useState(2000);
  const [maxUsage, setMaxUsage] = useState(100);
  const [expiresAt, setExpiresAt] = useState('2027-01-31');

  const handleCreatePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !title.trim()) return;
    addPromoCode({
      code: code.trim().toUpperCase(),
      title: title.trim(),
      discountPercent: Number(discountPercent),
      minOrderAmount: Number(minOrderAmount),
      maxUsage: Number(maxUsage),
      active: true,
      expiresAt,
    });
    setModalOpen(false);
    setCode('');
    setTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Promo Codes Section */}
      <section className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-6 space-y-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Tag className="w-5 h-5 text-[#C9973E]" />
            <div>
              <h2 className="text-base font-bold text-[#13203A]">Промокоды и скидки</h2>
              <p className="text-xs text-[#6B6670]">
                Активные промокоды сразу работают в корзине интернет-магазина SEOUL BEAUTY
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#14223D] to-[#233860] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Создать промокод</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {promoCodes.map((promo) => (
            <div
              key={promo.id}
              className="rounded-2xl border border-[#EFE4D6] p-5 bg-[#FDF8F1] flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/80 hover:shadow-[0_18px_36px_-14px_rgba(201,151,62,0.28)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <span className="font-mono text-base font-bold text-[#13203A]">
                      {promo.code}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                        promo.active
                          ? 'bg-[#E8F8F0] text-[#20A464]'
                          : 'bg-[#EFE4D6] text-[#6B6670]'
                      }`}
                    >
                      {promo.active ? 'Активен' : 'Пауза'}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#4A4358]">{promo.title}</p>
                </div>

                <span className="text-lg font-bold text-[#C9973E] tabular-nums">
                  −{promo.discountPercent}%
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-[#6B6670] pt-3 border-t border-[#EFE4D6]">
                <span className="tabular-nums">
                  Использован: {promo.usageCount} / {promo.maxUsage} · Мин. заказ:{' '}
                  {promo.minOrderAmount.toLocaleString('ru-RU')} {settings.currency}
                </span>
                <button
                  type="button"
                  onClick={() => togglePromoStatus(promo.id)}
                  className="inline-flex items-center gap-1 font-semibold text-[#13203A] hover:text-[#C9973E] cursor-pointer"
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{promo.active ? 'Отключить' : 'Включить'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Campaigns Table */}
      <section className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-6 space-y-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
        <div className="flex items-center gap-2.5">
          <Megaphone className="w-5 h-5 text-[#C9973E]" />
          <h2 className="text-base font-bold text-[#13203A]">Маркетинговые кампании</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EFE4D6] text-xs font-semibold text-[#6B6670]">
                <th className="py-3 pr-4">Кампания</th>
                <th className="py-3 px-4">Канал</th>
                <th className="py-3 px-4">Период</th>
                <th className="py-3 px-4 text-right">Бюджет</th>
                <th className="py-3 px-4 text-right">Выручка</th>
                <th className="py-3 pl-4 text-right">ROI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF2E8] text-sm">
              {campaigns.map((c) => {
                const roi = Math.round(((c.revenueGenerated - c.budget) / c.budget) * 100);
                return (
                  <tr key={c.id} className="hover:bg-[#FDF8F1] transition-colors">
                    <td className="py-3.5 pr-4 font-semibold text-[#13203A]">{c.name}</td>
                    <td className="py-3.5 px-4 text-xs text-[#5E586F]">{c.channel}</td>
                    <td className="py-3.5 px-4 text-xs text-[#6B6670]">{c.period}</td>
                    <td className="py-3.5 px-4 text-right tabular-nums text-xs text-[#5E586F]">
                      {c.budget.toLocaleString('ru-RU')} {settings.currency}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#13203A] tabular-nums">
                      {c.revenueGenerated.toLocaleString('ru-RU')} {settings.currency}
                    </td>
                    <td className="py-3.5 pl-4 text-right font-semibold text-[#20A464] tabular-nums">
                      +{roi}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#13203A]/40 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          />
          <form
            onSubmit={handleCreatePromo}
            className="relative z-10 w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-[#EFE4D6] space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#13203A]">Новый промокод</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6670]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">Код *</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="WINTER25"
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm font-mono uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">Название акции *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Скидка 25% на сыворотки"
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Скидка %</label>
                <input
                  type="number"
                  min={1}
                  max={80}
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Мин. сумма</label>
                <input
                  type="number"
                  value={minOrderAmount}
                  onChange={(e) => setMinOrderAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E586F] mb-1">Лимит</label>
                <input
                  type="number"
                  value={maxUsage}
                  onChange={(e) => setMaxUsage(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">Действует до</label>
              <input
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#EFE4D6] text-xs font-semibold"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#1B2D4F] text-white text-xs font-semibold cursor-pointer"
              >
                Запустить промокод
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
