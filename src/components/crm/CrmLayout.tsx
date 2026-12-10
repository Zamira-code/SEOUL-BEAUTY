import React, { useMemo, useState } from 'react';
import {
  BarChart2,
  Bell,
  Calendar,
  ChevronDown,
  Coins,
  FileText,
  Home,
  Layers,
  LayoutGrid,
  Megaphone,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Store,
  User,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CrmPage } from '../../types';

interface NavEntry {
  key: string;
  page: CrmPage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: boolean;
}

const CRM_NAV: NavEntry[] = [
  { key: 'dashboard', page: 'dashboard', label: 'Дашборд', icon: Home },
  { key: 'orders', page: 'orders', label: 'Заказы', icon: ShoppingCart, badge: true },
  { key: 'customers', page: 'customers', label: 'Клиенты', icon: User },
  { key: 'products', page: 'products', label: 'Товары', icon: Package },
  { key: 'categories', page: 'products', label: 'Категории', icon: LayoutGrid },
  { key: 'inventory', page: 'inventory', label: 'Склад', icon: Layers },
  { key: 'sales', page: 'analytics', label: 'Продажи', icon: BarChart2 },
  { key: 'finance', page: 'analytics', label: 'Финансы', icon: Coins },
  { key: 'marketing', page: 'marketing', label: 'Маркетинг', icon: Megaphone },
  { key: 'reports', page: 'analytics', label: 'Отчеты', icon: FileText },
  { key: 'staff', page: 'settings', label: 'Сотрудники', icon: Users },
  { key: 'settings', page: 'settings', label: 'Настройки', icon: Settings },
];

const PAGE_SUBTITLES: Record<CrmPage, string> = {
  dashboard: 'Обзор бизнеса, продажи и ключевые показатели',
  orders: 'Заказы, доставка и учет оплат',
  customers: 'База клиентов и история покупок',
  products: 'Товары, категории и корейские бренды',
  inventory: 'Склад, движение товаров и поставщики',
  marketing: 'Промокоды, акции и кампании',
  analytics: 'Финансовая аналитика, расходы и отчеты',
  settings: 'Настройки магазина, сотрудники и роли',
};

function GoldLotusMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 6C24.2 12.2 25.5 19 20 27C14.5 19 15.8 12.2 20 6Z"
        fill="rgba(235, 195, 116, 0.16)"
        stroke="#EBC374"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M20 27C11.5 25.5 7 19.5 6.5 12C12.5 13.2 17 18.2 20 27Z"
        fill="rgba(235, 195, 116, 0.14)"
        stroke="#EBC374"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M20 27C28.5 25.5 33 19.5 33.5 12C27.5 13.2 23 18.2 20 27Z"
        fill="rgba(235, 195, 116, 0.14)"
        stroke="#EBC374"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M11 29.5C16.5 32.5 23.5 32.5 29 29.5"
        stroke="#EBC374"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CrmLayout({ children }: { children: React.ReactNode }) {
  const {
    crmPage,
    setCrmPage,
    setAppMode,
    settings,
    notifications,
    markNotificationsRead,
    orders,
    customers,
    products,
    activeEmployee,
    employees,
    setActiveEmployeeId,
  } = useApp();

  const [activeKey, setActiveKey] = useState<string>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [dateRange, setDateRange] = useState<'dec10' | 'nov30'>('dec10');
  const [globalSearch, setGlobalSearch] = useState('');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const activeOrdersBadge = orders.filter(
    (o) => o.status === 'Новый' || o.status === 'В обработке'
  ).length;

  const allowedNav = useMemo(
    () => CRM_NAV.filter((item) => activeEmployee.permissions.includes(item.page)),
    [activeEmployee]
  );

  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return null;
    return {
      orders: orders
        .filter(
          (o) =>
            o.orderNumber.toLowerCase().includes(q) ||
            o.customerName.toLowerCase().includes(q)
        )
        .slice(0, 3),
      customers: customers
        .filter(
          (c) =>
            c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q)
        )
        .slice(0, 3),
      products: products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q)
        )
        .slice(0, 3),
    };
  }, [globalSearch, orders, customers, products]);

  const handleNavClick = (item: NavEntry) => {
    setActiveKey(item.key);
    setCrmPage(item.page);
    setMobileNavOpen(false);
  };

  const firstName = activeEmployee.name.split(' ')[0];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#FDF8F1] via-[#FAF2E8] to-[#F6EBDC] text-[#13203A] flex overflow-x-hidden">
      {/* Ambient Luminous Translucent Glass Spheres & Golden Light Arcs (matching reference mockup) */}
      <div
        className="pointer-events-none select-none fixed inset-0 z-[5] overflow-hidden"
        aria-hidden="true"
      >
        {/* Delicate Golden Orbital Arcs */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          className="absolute inset-0 w-full h-full opacity-90"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="goldOrbitArc" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFE49E" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#EBC374" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -60 760 C 120 690, 265 520, 235 240"
            stroke="url(#goldOrbitArc)"
            strokeWidth="2"
          />
          <path
            d="M 860 920 C 1020 790, 1280 710, 1490 540"
            stroke="url(#goldOrbitArc)"
            strokeWidth="1.8"
          />
        </svg>

        {/* Top-center luminous translucent pearl orb */}
        <div
          className="absolute top-[12px] left-[54%] w-36 h-36 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96) 0%, rgba(255,249,235,0.52) 44%, rgba(240,207,134,0.28) 76%, rgba(255,255,255,0.78) 100%)',
            boxShadow:
              'inset 0 3px 14px rgba(255,255,255,0.98), inset -6px -8px 20px rgba(235,195,116,0.32), 0 16px 42px rgba(212,164,77,0.22)',
            border: '1.5px solid rgba(255,255,255,0.88)',
          }}
        />

        {/* Upper-right medium glowing glass sphere */}
        <div
          className="hidden sm:block absolute top-[195px] right-[-24px] w-32 h-32 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 28% 25%, rgba(255,255,255,0.96) 0%, rgba(253,245,232,0.46) 48%, rgba(240,207,134,0.32) 82%, rgba(255,255,255,0.78) 100%)',
            boxShadow:
              'inset 0 3px 14px rgba(255,255,255,0.95), 0 18px 44px rgba(235,195,116,0.28)',
            border: '1.5px solid rgba(255,255,255,0.85)',
          }}
        />

        {/* Small floating radiant pearl droplet */}
        <div
          className="hidden md:block absolute top-[345px] right-[18px] w-11 h-11 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 32% 30%, rgba(255,255,255,1) 0%, rgba(245,215,142,0.45) 65%, rgba(255,255,255,0.88) 100%)',
            boxShadow:
              'inset 0 2px 8px rgba(255,255,255,0.98), 0 10px 24px rgba(235,195,116,0.36)',
            border: '1.5px solid rgba(255,255,255,0.92)',
          }}
        />

        {/* Large luminous bottom-left glass orb along sidebar seam */}
        <div
          className="hidden lg:block absolute bottom-[44px] left-[220px] w-44 h-44 rounded-full backdrop-blur-[1px]"
          style={{
            background:
              'radial-gradient(circle at 28% 26%, rgba(255,255,255,0.92) 0%, rgba(255,248,236,0.36) 44%, rgba(235,195,116,0.26) 78%, rgba(255,255,255,0.72) 100%)',
            boxShadow:
              'inset 0 3px 16px rgba(255,255,255,0.96), inset -8px -10px 26px rgba(235,195,116,0.32), 0 22px 54px rgba(20,34,61,0.22)',
            border: '1.5px solid rgba(255,255,255,0.8)',
          }}
        />

        {/* Bottom-left lower-corner glowing pearl sphere */}
        <div
          className="hidden lg:block absolute bottom-[-38px] left-[86px] w-44 h-44 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 35% 28%, rgba(255,255,255,0.82) 0%, rgba(240,207,134,0.3) 48%, rgba(26,43,76,0.18) 84%, rgba(255,255,255,0.58) 100%)',
            boxShadow:
              'inset 0 3px 14px rgba(255,255,255,0.85), 0 0 46px rgba(240,207,134,0.3)',
            border: '1.5px solid rgba(255,255,255,0.62)',
          }}
        />

        {/* Bottom-right warm translucent glass sphere */}
        <div
          className="hidden sm:block absolute bottom-[-32px] right-[-20px] w-44 h-44 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96) 0%, rgba(255,247,232,0.5) 46%, rgba(235,195,116,0.32) 82%, rgba(255,255,255,0.76) 100%)',
            boxShadow:
              'inset 0 3px 16px rgba(255,255,255,0.98), 0 18px 50px rgba(212,164,77,0.28)',
            border: '1.5px solid rgba(255,255,255,0.85)',
          }}
        />

        {/* Soft radiant gold light-bloom glints */}
        <div
          className="hidden lg:block absolute bottom-[216px] left-[262px] w-4 h-4 rounded-full bg-white blur-[0.5px]"
          style={{ boxShadow: '0 0 22px 8px rgba(245, 215, 142, 0.95)' }}
        />
        <div
          className="hidden sm:block absolute top-[288px] right-[82px] w-3 h-3 rounded-full bg-white"
          style={{ boxShadow: '0 0 16px 5px rgba(245, 215, 142, 0.85)' }}
        />
      </div>

      {/* Desktop Deep Navy Sidebar */}
      <aside className="relative z-20 hidden lg:flex w-64 shrink-0 flex-col justify-between bg-gradient-to-b from-[#13203A]/96 via-[#172746]/96 to-[#0F1B32]/96 text-white border-r border-[#24375C] px-4 py-6 sticky top-0 h-screen overflow-y-auto">
        <div>
          {/* Brand Logo + CRM Tag */}
          <div className="flex items-center gap-2.5 px-2 mb-7">
            <GoldLotusMark className="w-8 h-8 shrink-0" />
            <div className="flex items-center gap-2 min-w-0">
              <div className="font-serif leading-none">
                <p className="text-[15px] font-bold tracking-wide text-white">SEOUL</p>
                <p className="text-[15px] font-bold tracking-wide text-white mt-0.5">
                  BEAUTY
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#F0CF86] text-[#13203A] text-[10px] font-extrabold tracking-wider shrink-0">
                CRM
              </span>
            </div>
          </div>

          <nav className="space-y-1" aria-label="Разделы CRM">
            {allowedNav.map((item) => {
              const Icon = item.icon;
              const isSelected =
                activeKey === item.key ||
                (crmPage === item.page &&
                  !allowedNav.some(
                    (n) => n.key === activeKey && n.page === crmPage
                  ));
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-full text-sm transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-white/12 border border-[#EBC374]/85 text-white font-semibold shadow-[0_0_22px_rgba(235,195,116,0.18)]'
                      : 'border border-transparent text-white/75 hover:text-white hover:bg-white/6 font-medium'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-[17px] h-[17px] shrink-0 ${
                        isSelected ? 'text-[#F0CF86]' : 'text-white/70'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="min-w-[24px] h-5 px-1.5 rounded-full bg-[#F0CF86] text-[#13203A] text-[11px] font-bold flex items-center justify-center tabular-nums">
                      {activeOrdersBadge || orders.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-4 border-t border-white/10 space-y-2.5">
          <div className="px-3 py-2 rounded-2xl bg-white/6 border border-white/10 text-xs">
            <p className="text-white/55">Активная роль</p>
            <p className="font-semibold text-white truncate">
              {activeEmployee.name} · {activeEmployee.role}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAppMode('storefront')}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#F0CF86] hover:bg-[#E5BE6B] text-[#13203A] text-xs font-bold transition-colors cursor-pointer"
          >
            <Store className="w-4 h-4" />
            <span>Открыть магазин</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F1B32]/55 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-gradient-to-b from-[#13203A] to-[#0F1B32] text-white h-full p-5 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <GoldLotusMark className="w-7 h-7" />
                  <span className="font-serif text-sm font-bold text-white">SEOUL BEAUTY</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#F0CF86] text-[#13203A] text-[10px] font-extrabold">
                    CRM
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/75"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="space-y-1">
                {allowedNav.map((item) => {
                  const Icon = item.icon;
                  const isSelected = activeKey === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-full text-sm font-medium ${
                        isSelected
                          ? 'bg-white/12 border border-[#EBC374]/85 text-white'
                          : 'text-white/75 hover:bg-white/6'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded-full bg-[#F0CF86] text-[#13203A] text-[10px] font-bold tabular-nums">
                          {activeOrdersBadge || orders.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={() => setAppMode('storefront')}
              className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#F0CF86] text-[#13203A] text-xs font-bold"
            >
              <Store className="w-4 h-4" />
              <span>Открыть магазин</span>
            </button>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 min-w-0 flex flex-col">
        <header className="px-4 sm:px-8 pt-6 pb-2">
          <div className="max-w-[1440px] mx-auto flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(true)}
                  aria-label="Открыть меню CRM"
                  className="lg:hidden w-10 h-10 rounded-full bg-white border border-[#EFE4D6] flex items-center justify-center text-[#13203A] shrink-0"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <div className="min-w-0">
                  <h1 className="font-serif text-2xl sm:text-[32px] font-bold text-[#13203A] leading-tight truncate">
                    Добро пожаловать, {firstName}!
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6B6670] truncate mt-0.5">
                    {PAGE_SUBTITLES[crmPage]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                <div className="relative hidden md:block">
                  <Search className="w-4 h-4 text-[#7D7780] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                    placeholder="Поиск: заказ, клиент, товар..."
                    className="w-64 xl:w-80 pl-10 pr-4 py-2.5 rounded-full bg-white/95 border border-[#EFE4D6] shadow-xs text-sm text-[#13203A] placeholder:text-[#8E878F] focus:outline-none focus:border-[#D49A3A]"
                  />
                  {searchResults && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-[#EFE4D6] shadow-xl p-3 space-y-2 z-50">
                      {searchResults.orders.length === 0 &&
                      searchResults.customers.length === 0 &&
                      searchResults.products.length === 0 ? (
                        <p className="text-xs text-[#7D7780] p-2">Совпадений не найдено</p>
                      ) : (
                        <>
                          {searchResults.orders.map((o) => (
                            <button
                              key={o.id}
                              type="button"
                              onClick={() => {
                                setGlobalSearch('');
                                setActiveKey('orders');
                                setCrmPage('orders');
                              }}
                              className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#FAF2E8] text-xs flex justify-between cursor-pointer"
                            >
                              <span className="font-semibold text-[#13203A]">
                                {o.orderNumber} · {o.customerName}
                              </span>
                              <span className="text-[#7D7780] tabular-nums">
                                {o.total.toLocaleString('ru-RU')} {settings.currency}
                              </span>
                            </button>
                          ))}
                          {searchResults.customers.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                setGlobalSearch('');
                                setActiveKey('customers');
                                setCrmPage('customers');
                              }}
                              className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#FAF2E8] text-xs flex justify-between cursor-pointer"
                            >
                              <span className="font-semibold text-[#13203A]">{c.name}</span>
                              <span className="text-[#7D7780]">Клиент</span>
                            </button>
                          ))}
                          {searchResults.products.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => {
                                setGlobalSearch('');
                                setActiveKey('products');
                                setCrmPage('products');
                              }}
                              className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#FAF2E8] text-xs flex justify-between cursor-pointer"
                            >
                              <span className="font-semibold text-[#13203A] truncate pr-2">
                                {p.name}
                              </span>
                              <span className="text-[#C9973E] shrink-0">Товар</span>
                            </button>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Notification Bell */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setNotifOpen((v) => !v)}
                    aria-label="Уведомления"
                    className="relative w-10 h-10 rounded-full bg-white/95 border border-[#EFE4D6] shadow-xs flex items-center justify-center text-[#13203A] hover:border-[#D49A3A] cursor-pointer"
                  >
                    <Bell className="w-[18px] h-[18px]" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#13203A] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {notifOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-[#EFE4D6] shadow-xl p-4 z-50">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-[#13203A]">Уведомления</span>
                        <button
                          type="button"
                          onClick={markNotificationsRead}
                          className="text-xs font-medium text-[#C9973E] hover:underline cursor-pointer"
                        >
                          Прочитать все
                        </button>
                      </div>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-2.5 rounded-xl border text-xs ${
                              n.read
                                ? 'bg-white border-[#F2EAE0]'
                                : 'bg-[#FDF8F1] border-[#EFE4D6]'
                            }`}
                          >
                            <p className="font-semibold text-[#13203A]">{n.title}</p>
                            <p className="text-[#6B6670] mt-0.5">{n.description}</p>
                            <p className="text-[11px] text-[#9A939B] mt-1">{n.time}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* User Avatar + RBAC Profile Switcher */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setRoleMenuOpen((v) => !v)}
                    className="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full bg-white/95 border border-[#EFE4D6] shadow-xs hover:border-[#D49A3A] cursor-pointer"
                  >
                    <img
                      src="/assets/aistudio/_____________1c80755c.jpeg"
                      alt={activeEmployee.name}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover object-top"
                    />
                    <ChevronDown className="w-3.5 h-3.5 text-[#6B6670]" />
                  </button>

                  {roleMenuOpen && (
                    <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl border border-[#EFE4D6] shadow-xl p-2 z-50 space-y-1">
                      <p className="px-3 py-1.5 text-[11px] font-semibold text-[#7D7780]">
                        Профиль сотрудника (RBAC)
                      </p>
                      {employees
                        .filter((e) => e.active)
                        .map((emp) => (
                          <button
                            key={emp.id}
                            type="button"
                            onClick={() => {
                              setActiveEmployeeId(emp.id);
                              setRoleMenuOpen(false);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between cursor-pointer ${
                              emp.id === activeEmployee.id
                                ? 'bg-[#FAF2E8] font-semibold text-[#13203A]'
                                : 'hover:bg-[#FDF8F1] text-[#4B4750]'
                            }`}
                          >
                            <span>{emp.name}</span>
                            <span className="text-[11px] text-[#C9973E]">{emp.role}</span>
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Date Selector Pill matching screenshot */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setDateRange((prev) => (prev === 'dec10' ? 'nov30' : 'dec10'))
                }
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-[#EFE4D6] shadow-xs text-xs font-medium text-[#13203A] hover:border-[#D49A3A] cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-[#6B6670]" />
                <span>
                  {dateRange === 'dec10'
                    ? 'Дек 1, 2026 – Дек 10, 2026'
                    : 'Ноя 10, 2026 – Дек 10, 2026'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B6670]" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 pb-8 pt-2 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
