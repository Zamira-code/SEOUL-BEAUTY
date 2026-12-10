import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownUp,
  Download,
  Minus,
  PackageCheck,
  Plus,
  Truck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function CrmInventory() {
  const {
    products,
    inventoryMovements,
    suppliers,
    settings,
    adjustStock,
    addSupplier,
  } = useApp();

  const [subTab, setSubTab] = useState<'stock' | 'movements' | 'suppliers'>('stock');
  const [filter, setFilter] = useState<'all' | 'low' | 'out'>('all');

  const [supName, setSupName] = useState('');
  const [supCountry, setSupCountry] = useState('Южная Корея');
  const [supContact, setSupContact] = useState('');
  const [supPhone, setSupPhone] = useState('');
  const [supEmail, setSupEmail] = useState('');
  const [supLead, setSupLead] = useState(10);

  const filtered = useMemo(() => {
    if (filter === 'low') return products.filter((p) => p.stock > 0 && p.stock <= p.minStock);
    if (filter === 'out') return products.filter((p) => p.stock === 0);
    return products;
  }, [products, filter]);

  const totalUnits = products.reduce((s, p) => s + p.stock, 0);
  const totalCostValue = products.reduce((s, p) => s + p.stock * p.costPrice, 0);
  const lowCount = products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length;
  const outCount = products.filter((p) => p.stock === 0).length;

  const handleExportCsv = () => {
    const header = 'SKU,Название,Бренд,Остаток,Мин.остаток,Себестоимость,Цена,Поставщик\n';
    const rows = products
      .map(
        (p) =>
          `"${p.sku}","${p.name}","${p.brand}",${p.stock},${p.minStock},${p.costPrice},${p.price},"${p.supplier}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'seoul-beauty-inventory.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName.trim()) return;
    addSupplier({
      name: supName.trim(),
      country: supCountry.trim(),
      contactPerson: supContact.trim() || 'Менеджер',
      phone: supPhone.trim() || '+82 2 000 0000',
      email: supEmail.trim() || 'export@kr.com',
      leadTimeDays: Number(supLead),
    });
    setSupName('');
    setSupContact('');
    setSupPhone('');
    setSupEmail('');
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <p className="text-xs text-[#6B6670]">Всего единиц на складе</p>
          <p className="text-2xl font-bold text-[#13203A] tabular-nums mt-1">
            {totalUnits.toLocaleString('ru-RU')} шт.
          </p>
        </div>
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <p className="text-xs text-[#6B6670]">Закупочная стоимость</p>
          <p className="text-2xl font-bold text-[#13203A] tabular-nums mt-1">
            {totalCostValue.toLocaleString('ru-RU')} {settings.currency}
          </p>
        </div>
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <p className="text-xs text-[#6B6670]">Заканчиваются</p>
          <p className="text-2xl font-bold text-[#B45309] tabular-nums mt-1">{lowCount} SKU</p>
        </div>
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <p className="text-xs text-[#6B6670]">Нет в наличии</p>
          <p className="text-2xl font-bold text-[#DC2626] tabular-nums mt-1">{outCount} SKU</p>
        </div>
      </div>

      {/* Sub-navigation: Остатки | Движение склада | Поставщики */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-xl border border-[#EFE4D6] transition-all duration-200 hover:border-[#D49A3A]/60 hover:shadow-[0_10px_24px_-12px_rgba(201,151,62,0.22)]">
          <button
            type="button"
            onClick={() => setSubTab('stock')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'stock' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            Остатки ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('movements')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'movements' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            <ArrowDownUp className="w-3.5 h-3.5" />
            <span>Движение склада ({inventoryMovements.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('suppliers')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'suppliers' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Поставщики ({suppliers.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF2E8] hover:bg-[#F2E4CE] text-[#13203A] text-xs font-semibold cursor-pointer"
        >
          <Download className="w-4 h-4 text-[#C9973E]" />
          <span>Выгрузить CSV</span>
        </button>
      </div>

      {subTab === 'stock' && (
        <>
          <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-4 flex flex-wrap items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                filter === 'all' ? 'bg-[#1B2D4F] text-white' : 'bg-[#FDF8F1] text-[#5E586F]'
              }`}
            >
              Все позиции ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('low')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                filter === 'low' ? 'bg-[#B45309] text-white' : 'bg-[#FDF8F1] text-[#5E586F]'
              }`}
            >
              Мало на складе ({lowCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('out')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                filter === 'out' ? 'bg-[#DC2626] text-white' : 'bg-[#FDF8F1] text-[#5E586F]'
              }`}
            >
              Нулевой остаток ({outCount})
            </button>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFE4D6] bg-[#FDF8F1] text-xs font-semibold text-[#6B6670]">
                    <th className="py-3.5 px-5">Позиция / SKU</th>
                    <th className="py-3.5 px-4">Поставщик</th>
                    <th className="py-3.5 px-4 text-right">Закупка</th>
                    <th className="py-3.5 px-4 text-right">Маржа</th>
                    <th className="py-3.5 px-4">Статус</th>
                    <th className="py-3.5 px-5 text-right">Управление остатком</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF2E8] text-sm">
                  {filtered.map((p) => {
                    const marginPct = Math.round(((p.price - p.costPrice) / p.price) * 100);
                    const status =
                      p.stock === 0 ? 'Нет' : p.stock <= p.minStock ? 'Мало' : 'В норме';

                    return (
                      <tr key={p.id} className="hover:bg-[#FDF8F1] transition-colors">
                        <td className="py-3.5 px-5">
                          <p className="font-semibold text-[#13203A]">{p.name}</p>
                          <p className="text-xs font-mono text-[#6B6670]">{p.sku}</p>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#5E586F]">{p.supplier}</td>
                        <td className="py-3.5 px-4 text-right text-xs tabular-nums text-[#5E586F]">
                          {p.costPrice.toLocaleString('ru-RU')} {settings.currency}
                        </td>
                        <td className="py-3.5 px-4 text-right text-xs font-semibold text-[#20A464] tabular-nums">
                          +{marginPct}%
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                              status === 'Нет'
                                ? 'bg-[#FEE2E2] text-[#DC2626]'
                                : status === 'Мало'
                                  ? 'bg-[#FEF3C7] text-[#B45309]'
                                  : 'bg-[#E8F8F0] text-[#20A464]'
                            }`}
                          >
                            {status === 'В норме' ? (
                              <PackageCheck className="w-3.5 h-3.5" />
                            ) : (
                              <AlertTriangle className="w-3.5 h-3.5" />
                            )}
                            {status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => adjustStock(p.id, -1)}
                              className="w-8 h-8 rounded-lg border border-[#EFE4D6] flex items-center justify-center hover:bg-[#FAF2E8] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-10 text-center font-bold tabular-nums">
                              {p.stock}
                            </span>
                            <button
                              type="button"
                              onClick={() => adjustStock(p.id, 1)}
                              className="w-8 h-8 rounded-lg border border-[#EFE4D6] flex items-center justify-center hover:bg-[#FAF2E8] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                adjustStock(p.id, 15, 'Быстрая приемка партии (+15)')
                              }
                              className="px-2.5 py-1.5 rounded-lg bg-[#FAF2E8] hover:bg-[#F2E4CE] text-xs font-semibold text-[#13203A] cursor-pointer"
                            >
                              +15
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {subTab === 'movements' && (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFE4D6] bg-[#FDF8F1] text-xs font-semibold text-[#6B6670]">
                  <th className="py-3.5 px-5">Дата</th>
                  <th className="py-3.5 px-4">Товар / SKU</th>
                  <th className="py-3.5 px-4">Операция</th>
                  <th className="py-3.5 px-4">Причина</th>
                  <th className="py-3.5 px-4 text-right">Изменение</th>
                  <th className="py-3.5 px-5 text-right">Итоговый остаток</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF2E8] text-sm">
                {inventoryMovements.map((m) => (
                  <tr key={m.id} className="hover:bg-[#FDF8F1] transition-colors">
                    <td className="py-3 px-5 text-xs text-[#6B6670] tabular-nums">
                      {m.createdAt}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#13203A]">{m.productName}</p>
                      <p className="text-xs font-mono text-[#6B6670]">{m.sku}</p>
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#5E586F]">{m.type}</td>
                    <td className="py-3 px-4 text-xs text-[#6B6670]">{m.reason}</td>
                    <td
                      className={`py-3 px-4 text-right font-bold tabular-nums ${
                        m.delta > 0 ? 'text-[#20A464]' : 'text-[#DC2626]'
                      }`}
                    >
                      {m.delta > 0 ? `+${m.delta}` : m.delta}
                    </td>
                    <td className="py-3 px-5 text-right font-semibold text-[#13203A] tabular-nums">
                      {m.resultingStock} шт.
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'suppliers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 h-fit">
            {suppliers.map((s) => (
              <div
                key={s.id}
                className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 space-y-2 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-[#13203A]">{s.name}</h3>
                  <span className="text-xs font-semibold text-[#C9973E] tabular-nums">
                    ~{s.leadTimeDays} дней
                  </span>
                </div>
                <p className="text-xs text-[#6B6670]">{s.country}</p>
                <p className="text-xs text-[#4A4358]">Контакт: {s.contactPerson}</p>
                <p className="text-xs text-[#5E586F] tabular-nums">{s.phone}</p>
                <p className="text-xs text-[#6B6670]">{s.email}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddSupplier}
            className="lg:col-span-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 space-y-3 h-fit transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]"
          >
            <h3 className="text-sm font-bold text-[#13203A]">Добавить поставщика</h3>
            <input
              type="text"
              required
              value={supName}
              onChange={(e) => setSupName(e.target.value)}
              placeholder="Название компании *"
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
            />
            <input
              type="text"
              value={supCountry}
              onChange={(e) => setSupCountry(e.target.value)}
              placeholder="Страна / Город"
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
            />
            <input
              type="text"
              value={supContact}
              onChange={(e) => setSupContact(e.target.value)}
              placeholder="Контактное лицо"
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={supPhone}
                onChange={(e) => setSupPhone(e.target.value)}
                placeholder="Телефон"
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
              <input
                type="number"
                value={supLead}
                onChange={(e) => setSupLead(Number(e.target.value))}
                placeholder="Срок (дн.)"
                className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <input
              type="email"
              value={supEmail}
              onChange={(e) => setSupEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1B2D4F] text-white text-xs font-semibold cursor-pointer"
            >
              Сохранить поставщика
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
