import React, { useMemo, useState } from 'react';
import { Download, Plus, TrendingUp, Wallet } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Expense } from '../../types';

export function CrmAnalytics() {
  const { products, orders, customers, expenses, settings, addExpense } = useApp();
  const [subTab, setSubTab] = useState<'overview' | 'finance'>('overview');

  const [expTitle, setExpTitle] = useState('');
  const [expCategory, setExpCategory] = useState<Expense['category']>('Маркетинг');
  const [expAmount, setExpAmount] = useState(12000);
  const [expDate, setExpDate] = useState('2026-12-10');

  const totalRevenue = useMemo(
    () => orders.reduce((s, o) => s + o.total, 0) + 690400,
    [orders]
  );
  const totalExpenses = useMemo(
    () => expenses.reduce((s, e) => s + e.amount, 0),
    [expenses]
  );
  const netProfit = Math.max(0, totalRevenue - totalExpenses);
  const repeatCustomers = customers.filter((c) => c.ordersCount > 1).length;
  const retentionRate = Math.round((repeatCustomers / Math.max(1, customers.length)) * 100);

  const topProducts = useMemo(
    () => [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 6),
    [products]
  );

  const brandRevenue = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => {
      const val = (map.get(p.brand) ?? 0) + p.soldCount * p.price;
      map.set(p.brand, val);
    });
    const list = Array.from(map.entries())
      .map(([brand, revenue]) => ({ brand, revenue }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
    const maxRev = Math.max(...list.map((b) => b.revenue), 1);
    return list.map((b) => ({ ...b, pct: Math.round((b.revenue / maxRev) * 100) }));
  }, [products]);

  const handleDownloadReport = () => {
    const header = 'Товар,Бренд,Продано шт,Цена,Выручка\n';
    const rows = topProducts
      .map(
        (p) =>
          `"${p.name}","${p.brand}",${p.soldCount},${p.price},${p.soldCount * p.price}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'seoul-beauty-analytics.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle.trim()) return;
    addExpense({
      title: expTitle.trim(),
      category: expCategory,
      amount: Number(expAmount),
      date: expDate,
    });
    setExpTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-xl border border-[#EFE4D6] transition-all duration-200 hover:border-[#D49A3A]/60 hover:shadow-[0_10px_24px_-12px_rgba(201,151,62,0.22)]">
          <button
            type="button"
            onClick={() => setSubTab('overview')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'overview' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            Отчеты и продажи
          </button>
          <button
            type="button"
            onClick={() => setSubTab('finance')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'finance' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>Финансы и расходы ({expenses.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleDownloadReport}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF2E8] hover:bg-[#F2E4CE] text-xs font-semibold text-[#13203A] cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#C9973E]" />
          <span>Скачать отчет CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <p className="text-xs text-[#6B6670]">Валовая выручка</p>
          <p className="text-2xl font-bold text-[#13203A] tabular-nums mt-1">
            {totalRevenue.toLocaleString('ru-RU')} {settings.currency}
          </p>
          <p className="text-xs font-semibold text-[#20A464] mt-1">↑ +20.6% за месяц</p>
        </div>
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <p className="text-xs text-[#6B6670]">Операционные расходы</p>
          <p className="text-2xl font-bold text-[#DC2626] tabular-nums mt-1">
            {totalExpenses.toLocaleString('ru-RU')} {settings.currency}
          </p>
          <p className="text-xs text-[#6B6670] mt-1">{expenses.length} статей расходов</p>
        </div>
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <p className="text-xs text-[#6B6670]">Чистая прибыль (Net Profit)</p>
          <p className="text-2xl font-bold text-[#20A464] tabular-nums mt-1">
            {netProfit.toLocaleString('ru-RU')} {settings.currency}
          </p>
          <p className="text-xs text-[#6B6670] mt-1">
            Повторные покупки (Retention): {retentionRate}%
          </p>
        </div>
      </div>

      {subTab === 'overview' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-6 space-y-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#C9973E]" />
              <h2 className="text-base font-bold text-[#13203A]">Топ продаваемых товаров</h2>
            </div>

            <div className="divide-y divide-[#FAF2E8]">
              {topProducts.map((p, idx) => (
                <div key={p.id} className="py-3 px-2 -mx-2 rounded-xl flex items-center justify-between gap-3 text-sm transition-colors hover:bg-[#FAF2E8]/70">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 text-xs font-mono font-semibold text-[#6B6670]">
                      0{idx + 1}
                    </span>
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#13203A] truncate">{p.name}</p>
                      <p className="text-xs text-[#6B6670]">{p.brand}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 tabular-nums">
                    <p className="font-bold text-[#13203A]">
                      {(p.soldCount * p.price).toLocaleString('ru-RU')} {settings.currency}
                    </p>
                    <p className="text-xs text-[#6B6670]">{p.soldCount} шт.</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-6 space-y-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <h2 className="text-base font-bold text-[#13203A]">Выручка по брендам</h2>
            <div className="space-y-4">
              {brandRevenue.map((b) => (
                <div key={b.brand} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-[#13203A]">{b.brand}</span>
                    <span className="text-xs font-semibold text-[#6B6670] tabular-nums">
                      {b.revenue.toLocaleString('ru-RU')} {settings.currency}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#FAF2E8] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#1B2D4F] to-[#D4A44D]"
                      style={{ width: `${b.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFE4D6] bg-[#FDF8F1] text-xs font-semibold text-[#6B6670]">
                    <th className="py-3.5 px-5">Статья расхода</th>
                    <th className="py-3.5 px-4">Категория</th>
                    <th className="py-3.5 px-4">Дата</th>
                    <th className="py-3.5 px-5 text-right">Сумма</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF2E8] text-sm">
                  {expenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-[#FDF8F1] transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-[#13203A]">{exp.title}</td>
                      <td className="py-3.5 px-4 text-xs text-[#5E586F]">{exp.category}</td>
                      <td className="py-3.5 px-4 text-xs text-[#6B6670] tabular-nums">
                        {exp.date}
                      </td>
                      <td className="py-3.5 px-5 text-right font-bold text-[#DC2626] tabular-nums">
                        −{exp.amount.toLocaleString('ru-RU')} {settings.currency}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <form
            onSubmit={handleAddExpense}
            className="lg:col-span-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 space-y-3 h-fit transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]"
          >
            <h3 className="text-sm font-bold text-[#13203A]">Добавить расход</h3>
            <input
              type="text"
              required
              value={expTitle}
              onChange={(e) => setExpTitle(e.target.value)}
              placeholder="Описание расхода *"
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
            />
            <select
              value={expCategory}
              onChange={(e) => setExpCategory(e.target.value as Expense['category'])}
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white"
            >
              <option value="Закупка">Закупка товара</option>
              <option value="Маркетинг">Маркетинг и реклама</option>
              <option value="Аренда">Аренда бутика</option>
              <option value="Доставка">Доставка и логистика</option>
              <option value="Зарплата">Зарплата команды</option>
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                required
                value={expAmount}
                onChange={(e) => setExpAmount(Number(e.target.value))}
                placeholder="Сумма"
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
              <input
                type="date"
                value={expDate}
                onChange={(e) => setExpDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1B2D4F] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Утвердить расход</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
