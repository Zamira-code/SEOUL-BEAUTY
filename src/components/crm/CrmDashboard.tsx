import React, { useMemo, useState } from 'react';
import { Coins, Package, ShoppingCart, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OrderStatus } from '../../types';

const BASE_REVENUE_SERIES_10D = [
  { label: 'Дек 1', value: 78000 },
  { label: 'Дек 2', value: 196000 },
  { label: 'Дек 3', value: 162000 },
  { label: 'Дек 4', value: 268000 },
  { label: 'Дек 5', value: 224000 },
  { label: 'Дек 6', value: 392000 },
  { label: 'Дек 7', value: 365000 },
  { label: 'Дек 8', value: 575000 },
  { label: 'Дек 9', value: 640000 },
  { label: 'Дек 10', value: 718443 },
];

const STATUS_BADGE_MAP: Record<OrderStatus, { label: string; cls: string }> = {
  Новый: { label: 'Новый', cls: 'bg-[#1D3054] text-white' },
  'В обработке': { label: 'В обработке', cls: 'bg-[#E2A93B] text-white' },
  Доставляется: { label: 'Отправлен', cls: 'bg-[#488E63] text-white' },
  Выполнен: { label: 'Завершен', cls: 'bg-[#EAE0D2] text-[#4A4338]' },
  Отменен: { label: 'Отменен', cls: 'bg-[#FEE2E2] text-[#B91C1C]' },
};

export function CrmDashboard() {
  const { orders, customers, products, settings, setCrmPage } = useApp();
  const [hoveredIdx, setHoveredIdx] = useState<number>(9);
  const [period, setPeriod] = useState<'10d' | '30d'>('10d');

  const extraOrdersCount = Math.max(0, orders.length - 6);
  const extraSalesSum = useMemo(
    () => orders.slice(0, extraOrdersCount).reduce((s, o) => s + o.total, 0),
    [orders, extraOrdersCount]
  );

  const totalSales = 718443 + extraSalesSum;
  const totalOrders = 186 + extraOrdersCount;
  const totalCustomers = 1248 + Math.max(0, customers.length - 6);
  const totalInventoryUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const totalCatalogCount = 324 + (totalInventoryUnits - 275);

  const topSellingProducts = useMemo(
    () => [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 3),
    [products]
  );

  const revenueSeries = useMemo(() => {
    const base =
      period === '10d'
        ? BASE_REVENUE_SERIES_10D
        : BASE_REVENUE_SERIES_10D.map((d, idx) => ({
            label: d.label,
            value: Math.round(d.value * (1.1 + (idx % 3) * 0.06)),
          }));
    return base.map((point, idx) =>
      idx === base.length - 1 ? { ...point, value: point.value + extraSalesSum } : point
    );
  }, [period, extraSalesSum]);

  const chartW = 540;
  const chartH = 195;
  const padX = 18;
  const padY = 18;
  const maxVal = 800000;

  const points = revenueSeries.map((d, i) => {
    const x = padX + (i / (revenueSeries.length - 1)) * (chartW - padX * 2);
    const clamped = Math.min(maxVal, d.value);
    const y = chartH - padY - (clamped / maxVal) * (chartH - padY * 2);
    return { ...d, x, y };
  });

  const linePath = points
    .map((pt, i) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      const prev = points[i - 1];
      const cx = (prev.x + pt.x) / 2;
      return `C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartH - padY} L ${points[0].x} ${chartH - padY} Z`;

  const categorySegments = [
    {
      label: 'Уход за лицом',
      pct: 42,
      color: '#1B2D4F',
      dotHoverCls: 'group-hover:bg-[#5B82C4]',
      strokeHoverCls: 'group-hover:stroke-[#5B82C4]',
    },
    {
      label: 'Уход за волосами',
      pct: 24,
      color: '#F3CD7A',
      dotHoverCls: 'group-hover:bg-[#F5D68E]',
      strokeHoverCls: 'group-hover:stroke-[#F5D68E]',
    },
    {
      label: 'Макияж',
      pct: 18,
      color: '#949FB1',
      dotHoverCls: 'group-hover:bg-[#CBD5E1]',
      strokeHoverCls: 'group-hover:stroke-[#CBD5E1]',
    },
    {
      label: 'Уход за телом',
      pct: 10,
      color: '#263B63',
      dotHoverCls: 'group-hover:bg-[#7FA4E0]',
      strokeHoverCls: 'group-hover:stroke-[#7FA4E0]',
    },
    {
      label: 'Прочее',
      pct: 6,
      color: '#596C91',
      dotHoverCls: 'group-hover:bg-[#EBC374]',
      strokeHoverCls: 'group-hover:stroke-[#EBC374]',
    },
  ];

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let runningOffset = 0;

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Cards matching screenshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Hero Navy KPI Card */}
        <button
          type="button"
          onClick={() => setCrmPage('analytics')}
          className="group relative overflow-hidden text-left rounded-3xl bg-gradient-to-br from-[#14223D] via-[#1C2F54] to-[#28406E] text-white p-5 shadow-[0_18px_40px_-15px_rgba(20,34,61,0.45)] border border-[#2C4472] flex items-center gap-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#F0CF86] hover:ring-2 hover:ring-[#EBC374]/50 hover:shadow-[0_26px_54px_-12px_rgba(20,34,61,0.75)] cursor-pointer"
        >
          <div className="relative z-10 w-12 h-12 rounded-2xl bg-white/10 border border-[#EBC374]/30 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#EBC374]/20 group-hover:border-[#F0CF86]">
            <Coins className="w-6 h-6 text-[#F0CF86]" />
          </div>
          <div className="relative z-10 min-w-0">
            <p className="text-xs font-medium text-white/75 group-hover:text-white transition-colors">
              Валовая выручка
            </p>
            <p className="text-2xl font-bold text-white tabular-nums truncate mt-0.5">
              {totalSales.toLocaleString('ru-RU')} {settings.currency}
            </p>
            <p className="text-xs font-semibold text-[#5EEAD4] mt-1">
              ↑ +20.6% за месяц
            </p>
          </div>
        </button>

        {/* Orders KPI */}
        <button
          type="button"
          onClick={() => setCrmPage('orders')}
          className="group relative overflow-hidden text-left rounded-3xl bg-white/90 backdrop-blur-md border border-[#EFE4D6] p-5 shadow-[0_12px_32px_-16px_rgba(115,85,45,0.16)] flex items-center gap-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#F0CF86] hover:ring-2 hover:ring-[#EBC374]/50 hover:shadow-[0_26px_54px_-12px_rgba(20,34,61,0.75)] cursor-pointer"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#14223D] via-[#1C2F54] to-[#28406E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#FDF7EC] border border-[#F3E3C4] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-[#EBC374]/50">
            <ShoppingCart className="w-6 h-6 text-[#C9973E] transition-colors duration-300 group-hover:text-[#F0CF86]" />
          </div>
          <div className="relative z-10 min-w-0">
            <p className="text-xs font-medium text-[#6B6670] transition-colors duration-300 group-hover:text-white/80">
              Заказы
            </p>
            <p className="text-2xl font-bold text-[#13203A] tabular-nums mt-0.5 transition-colors duration-300 group-hover:text-white">
              {totalOrders.toLocaleString('ru-RU')}
            </p>
            <p className="text-xs font-semibold text-[#20A464] mt-1 transition-colors duration-300 group-hover:text-[#5EEAD4]">
              ↑ +14.8%
            </p>
          </div>
        </button>

        {/* Customers KPI */}
        <button
          type="button"
          onClick={() => setCrmPage('customers')}
          className="group relative overflow-hidden text-left rounded-3xl bg-white/90 backdrop-blur-md border border-[#EFE4D6] p-5 shadow-[0_12px_32px_-16px_rgba(115,85,45,0.16)] flex items-center gap-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#F0CF86] hover:ring-2 hover:ring-[#EBC374]/50 hover:shadow-[0_26px_54px_-12px_rgba(20,34,61,0.75)] cursor-pointer"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#14223D] via-[#1C2F54] to-[#28406E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#FDF7EC] border border-[#F3E3C4] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-[#EBC374]/50">
            <Users className="w-6 h-6 text-[#C9973E] transition-colors duration-300 group-hover:text-[#F0CF86]" />
          </div>
          <div className="relative z-10 min-w-0">
            <p className="text-xs font-medium text-[#6B6670] transition-colors duration-300 group-hover:text-white/80">
              Клиенты
            </p>
            <p className="text-2xl font-bold text-[#13203A] tabular-nums mt-0.5 transition-colors duration-300 group-hover:text-white">
              {totalCustomers.toLocaleString('ru-RU')}
            </p>
            <p className="text-xs font-semibold text-[#20A464] mt-1 transition-colors duration-300 group-hover:text-[#5EEAD4]">
              ↑ +9.3%
            </p>
          </div>
        </button>

        {/* Products KPI */}
        <button
          type="button"
          onClick={() => setCrmPage('products')}
          className="group relative overflow-hidden text-left rounded-3xl bg-white/90 backdrop-blur-md border border-[#EFE4D6] p-5 shadow-[0_12px_32px_-16px_rgba(115,85,45,0.16)] flex items-center gap-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#F0CF86] hover:ring-2 hover:ring-[#EBC374]/50 hover:shadow-[0_26px_54px_-12px_rgba(20,34,61,0.75)] cursor-pointer"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#14223D] via-[#1C2F54] to-[#28406E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#FDF7EC] border border-[#F3E3C4] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-[#EBC374]/50">
            <Package className="w-6 h-6 text-[#C9973E] transition-colors duration-300 group-hover:text-[#F0CF86]" />
          </div>
          <div className="relative z-10 min-w-0">
            <p className="text-xs font-medium text-[#6B6670] transition-colors duration-300 group-hover:text-white/80">
              Товары
            </p>
            <p className="text-2xl font-bold text-[#13203A] tabular-nums mt-0.5 transition-colors duration-300 group-hover:text-white">
              {totalCatalogCount.toLocaleString('ru-RU')}
            </p>
            <p className="text-xs font-semibold text-[#20A464] mt-1 transition-colors duration-300 group-hover:text-[#5EEAD4]">
              ↑ +6.7%
            </p>
          </div>
        </button>
      </div>

      {/* Middle Row: Sales by Category Donut + Revenue Area Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="group relative overflow-hidden lg:col-span-5 bg-white/90 backdrop-blur-md rounded-3xl border border-[#EFE4D6] p-6 shadow-[0_12px_32px_-16px_rgba(115,85,45,0.16)] flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.006] hover:border-[#F0CF86] hover:ring-2 hover:ring-[#EBC374]/45 hover:shadow-[0_26px_54px_-12px_rgba(20,34,61,0.72)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#14223D] via-[#1C2F54] to-[#28406E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <h2 className="relative z-10 text-lg font-bold text-[#13203A] mb-4 transition-colors duration-300 group-hover:text-white">
            Продажи по категориям
          </h2>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6 my-auto">
            <div className="relative w-44 h-44 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                {categorySegments.map((seg) => {
                  const dashLen = (seg.pct / 100) * circumference;
                  const dashArray = `${dashLen} ${circumference - dashLen}`;
                  const dashOffset = -runningOffset;
                  runningOffset += dashLen;
                  return (
                    <circle
                      key={seg.label}
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="transparent"
                      stroke={seg.color}
                      strokeWidth="24"
                      strokeDasharray={dashArray}
                      strokeDashoffset={dashOffset}
                      className={`transition-colors duration-300 ${seg.strokeHoverCls}`}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-bold text-[#13203A] tabular-nums transition-colors duration-300 group-hover:text-white">
                  {totalSales.toLocaleString('ru-RU')}
                </span>
                <span className="text-xs font-medium text-[#6B6670] transition-colors duration-300 group-hover:text-white/75">
                  {settings.currency}
                </span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-1.5">
              {categorySegments.map((cat) => (
                <div
                  key={cat.label}
                  className="flex items-center justify-between text-xs sm:text-sm px-2.5 py-1.5 -mx-2 rounded-xl transition-all duration-200 hover:bg-[#FAF2E8] group-hover:hover:bg-white/10 hover:translate-x-1"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors duration-300 ${cat.dotHoverCls}`}
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="font-medium text-[#2A3347] truncate transition-colors duration-300 group-hover:text-white/85">
                      {cat.label}
                    </span>
                  </div>
                  <span className="font-semibold text-[#13203A] tabular-nums shrink-0 pl-2 transition-colors duration-300 group-hover:text-white">
                    {cat.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="group relative overflow-hidden lg:col-span-7 bg-white/90 backdrop-blur-md rounded-3xl border border-[#EFE4D6] p-6 shadow-[0_12px_32px_-16px_rgba(115,85,45,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.006] hover:border-[#F0CF86] hover:ring-2 hover:ring-[#EBC374]/45 hover:shadow-[0_26px_54px_-12px_rgba(20,34,61,0.72)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#14223D] via-[#1C2F54] to-[#28406E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-bold text-[#13203A] transition-colors duration-300 group-hover:text-white">
              Динамика продаж
            </h2>
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1 p-0.5 bg-[#FAF2E8] rounded-full border border-[#EFE4D6] transition-colors duration-300 group-hover:bg-white/10 group-hover:border-white/20">
                <button
                  type="button"
                  onClick={() => setPeriod('10d')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors duration-200 ${
                    period === '10d'
                      ? 'bg-white text-[#13203A] shadow-xs group-hover:bg-[#F0CF86]'
                      : 'text-[#6B6670] group-hover:text-white/75'
                  }`}
                >
                  10 дней
                </button>
                <button
                  type="button"
                  onClick={() => setPeriod('30d')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors duration-200 ${
                    period === '30d'
                      ? 'bg-white text-[#13203A] shadow-xs group-hover:bg-[#F0CF86]'
                      : 'text-[#6B6670] group-hover:text-white/75'
                  }`}
                >
                  30 дней
                </button>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#1F6E4A] text-white text-xs font-bold tabular-nums transition-colors duration-300 group-hover:bg-[#5EEAD4]/20 group-hover:text-[#5EEAD4]">
                ↑ +17.2%
              </span>
            </div>
          </div>

          <div className="relative z-10 flex gap-3 items-stretch">
            {/* Y-axis scale matching screenshot */}
            <div className="flex flex-col justify-between text-[11px] font-medium text-[#6B6670] py-3 tabular-nums transition-colors duration-300 group-hover:text-white/70">
              <span>800K</span>
              <span>600K</span>
              <span>400K</span>
              <span>200K</span>
              <span>0</span>
            </div>

            <div className="flex-1 min-w-0">
              <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-48 overflow-visible">
                <defs>
                  <linearGradient id="navySalesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1B2D4F" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#1B2D4F" stopOpacity="0.03" />
                  </linearGradient>
                  <linearGradient id="goldSalesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F0CF86" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#F0CF86" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[0.25, 0.5, 0.75, 1].map((ratio) => (
                  <line
                    key={ratio}
                    x1={padX}
                    x2={chartW - padX}
                    y1={padY + ratio * (chartH - padY * 2)}
                    y2={padY + ratio * (chartH - padY * 2)}
                    stroke="#F2EAE0"
                    strokeWidth="1"
                    className="transition-colors duration-300 group-hover:stroke-white/15"
                  />
                ))}

                <path
                  d={areaPath}
                  fill="url(#navySalesFill)"
                  className="transition-opacity duration-300 group-hover:opacity-0"
                />
                <path
                  d={areaPath}
                  fill="url(#goldSalesFill)"
                  className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#1B2D4F"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  className="transition-colors duration-300 group-hover:stroke-[#F0CF86]"
                />

                {points.map((pt, idx) => {
                  const isActive = idx === hoveredIdx;
                  return (
                    <g
                      key={pt.label}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      className="cursor-pointer"
                    >
                      <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 5.5 : 4}
                        fill="#F0CF86"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      {isActive && (
                        <g transform={`translate(${Math.min(Math.max(pt.x, 55), chartW - 55)}, ${Math.max(pt.y - 34, 4)})`}>
                          <rect
                            x="-48"
                            y="0"
                            width="96"
                            height="24"
                            rx="8"
                            fill="#13203A"
                            className="transition-colors duration-300 group-hover:fill-[#F0CF86]"
                          />
                          <text
                            x="0"
                            y="15.5"
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="10.5"
                            fontWeight="600"
                            className="transition-colors duration-300 group-hover:fill-[#13203A]"
                          >
                            {pt.value.toLocaleString('ru-RU')} {settings.currency}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="flex justify-between px-2 text-[11px] font-medium text-[#6B6670] mt-1 transition-colors duration-300 group-hover:text-white/70">
                <span>Дек 1</span>
                <span>Дек 3</span>
                <span>Дек 5</span>
                <span>Дек 7</span>
                <span>Дек 9</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Row: Recent Orders + Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Orders Table */}
        <section className="group relative overflow-hidden lg:col-span-6 bg-white/90 backdrop-blur-md rounded-3xl border border-[#EFE4D6] p-6 shadow-[0_12px_32px_-16px_rgba(115,85,45,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.006] hover:border-[#F0CF86] hover:ring-2 hover:ring-[#EBC374]/45 hover:shadow-[0_26px_54px_-12px_rgba(20,34,61,0.72)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#14223D] via-[#1C2F54] to-[#28406E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="relative z-10 flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#13203A] transition-colors duration-300 group-hover:text-white">
              Последние заказы
            </h2>
            <button
              type="button"
              onClick={() => setCrmPage('orders')}
              className="text-xs font-semibold text-[#C9973E] hover:underline cursor-pointer transition-colors duration-300 group-hover:text-[#F0CF86]"
            >
              Смотреть все →
            </button>
          </div>

          <div className="relative z-10 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs font-medium text-[#7D7780] border-b border-[#F2EAE0] transition-colors duration-300 group-hover:text-white/65 group-hover:border-white/15">
                  <th className="pb-2.5 pr-2">№</th>
                  <th className="pb-2.5 pr-2">Клиент</th>
                  <th className="pb-2.5 pr-2">Сумма</th>
                  <th className="pb-2.5 text-right">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EFE7] text-xs sm:text-sm transition-colors duration-300 group-hover:divide-white/10">
                {orders.slice(0, 4).map((o) => {
                  const badge = STATUS_BADGE_MAP[o.status];
                  return (
                    <tr
                      key={o.id}
                      onClick={() => setCrmPage('orders')}
                      className="transition-colors duration-200 hover:bg-[#FAF2E8] group-hover:hover:bg-white/10 cursor-pointer"
                    >
                      <td className="py-3 pr-2 font-mono font-semibold text-[#13203A] whitespace-nowrap transition-colors duration-300 group-hover:text-[#F0CF86]">
                        {o.orderNumber}
                      </td>
                      <td className="py-3 pr-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F3E3C4] to-[#E5C17B] text-[#13203A] text-[11px] font-bold flex items-center justify-center shrink-0">
                            {o.customerName.slice(0, 1)}
                          </div>
                          <span className="font-medium text-[#13203A] truncate transition-colors duration-300 group-hover:text-white">
                            {o.customerName}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 pr-2 font-semibold text-[#13203A] tabular-nums whitespace-nowrap transition-colors duration-300 group-hover:text-white">
                        {o.total.toLocaleString('ru-RU')} {settings.currency}
                      </td>
                      <td className="py-3 text-right">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors duration-300 ${badge.cls} ${
                            o.status === 'Новый'
                              ? 'group-hover:bg-[#F0CF86] group-hover:text-[#13203A]'
                              : ''
                          }`}
                        >
                          {badge.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Top Products */}
        <section className="group relative overflow-hidden lg:col-span-6 bg-white/90 backdrop-blur-md rounded-3xl border border-[#EFE4D6] p-6 shadow-[0_12px_32px_-16px_rgba(115,85,45,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.006] hover:border-[#F0CF86] hover:ring-2 hover:ring-[#EBC374]/45 hover:shadow-[0_26px_54px_-12px_rgba(20,34,61,0.72)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#14223D] via-[#1C2F54] to-[#28406E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="relative z-10 flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#13203A] transition-colors duration-300 group-hover:text-white">
              Топ товаров
            </h2>
            <button
              type="button"
              onClick={() => setCrmPage('products')}
              className="text-xs font-semibold text-[#C9973E] hover:underline cursor-pointer transition-colors duration-300 group-hover:text-[#F0CF86]"
            >
              Смотреть все →
            </button>
          </div>

          <div className="relative z-10 divide-y divide-[#F5EFE7] transition-colors duration-300 group-hover:divide-white/10">
            {topSellingProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => setCrmPage('products')}
                className="py-3 px-2.5 -mx-2.5 rounded-2xl flex items-center justify-between gap-3 transition-all duration-200 hover:bg-[#FAF2E8] group-hover:hover:bg-white/10 hover:translate-x-1 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-xl object-cover bg-[#FAF2E8] border border-[#EFE4D6] shrink-0 group-hover:border-[#EBC374]/50"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#13203A] truncate transition-colors duration-300 group-hover:text-white">
                      {p.name}
                    </p>
                    <p className="text-xs text-[#7D7780] truncate transition-colors duration-300 group-hover:text-white/70">
                      {p.category} · {p.brand}
                    </p>
                  </div>
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#13203A] tabular-nums shrink-0 transition-colors duration-300 group-hover:text-white">
                  {p.soldCount} шт.{' '}
                  <span className="text-[#20A464] transition-colors duration-300 group-hover:text-[#5EEAD4]">
                    ↑
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
