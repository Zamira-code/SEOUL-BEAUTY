import React, { useState } from 'react';
import { Check, Plus, RotateCcw, Save, Shield, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CrmPage, UserRole } from '../../types';

const ROLE_DEFAULT_PERMS: Record<UserRole, CrmPage[]> = {
  Admin: [
    'dashboard',
    'orders',
    'customers',
    'products',
    'inventory',
    'marketing',
    'analytics',
    'settings',
  ],
  Manager: ['dashboard', 'orders', 'customers', 'products', 'inventory', 'marketing'],
  Employee: ['dashboard', 'orders', 'inventory'],
};

export function CrmSettings() {
  const {
    settings,
    employees,
    activeEmployee,
    setActiveEmployeeId,
    addEmployee,
    toggleEmployeeActive,
    updateSettings,
    resetDemoData,
  } = useApp();

  const [subTab, setSubTab] = useState<'store' | 'employees'>('store');
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empRole, setEmpRole] = useState<UserRole>('Manager');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empName.trim()) return;
    addEmployee({
      name: empName.trim(),
      email: empEmail.trim() || 'staff@seoulbeauty.kg',
      role: empRole,
      permissions: ROLE_DEFAULT_PERMS[empRole],
      active: true,
    });
    setEmpName('');
    setEmpEmail('');
  };

  return (
    <div className="space-y-5">
      <div className="inline-flex items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-xl border border-[#EFE4D6] transition-all duration-200 hover:border-[#D49A3A]/60 hover:shadow-[0_10px_24px_-12px_rgba(201,151,62,0.22)]">
        <button
          type="button"
          onClick={() => setSubTab('store')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            subTab === 'store' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
          }`}
        >
          Магазин и доставка
        </button>
        <button
          type="button"
          onClick={() => setSubTab('employees')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            subTab === 'employees' ? 'bg-[#1B2D4F] text-white' : 'text-[#5E586F]'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Сотрудники и роли ({employees.length})</span>
        </button>
      </div>

      {subTab === 'store' ? (
        <form
          onSubmit={handleSave}
          className="bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-6 space-y-5 max-w-4xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#EFE4D6]">
            <div>
              <h2 className="text-base font-bold text-[#13203A]">Профиль магазина и доставки</h2>
              <p className="text-xs text-[#6B6670]">
                Изменения автоматически обновляются на витрине SEOUL BEAUTY
              </p>
            </div>
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#20A464]">
                <Check className="w-4 h-4" />
                Сохранено
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                Название магазина
              </label>
              <input
                type="text"
                value={form.storeName}
                onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                Владелец / Менеджер
              </label>
              <input
                type="text"
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">Телефон</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">Email</label>
              <input
                type="email"
                value={form.ownerEmail}
                onChange={(e) => setForm({ ...form, ownerEmail: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5E586F] mb-1">Адрес бутика</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">Валюта</label>
              <input
                type="text"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                Бесплатная доставка от
              </label>
              <input
                type="number"
                value={form.freeDeliveryThreshold}
                onChange={(e) =>
                  setForm({ ...form, freeDeliveryThreshold: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5E586F] mb-1">
                Стоимость доставки
              </label>
              <input
                type="number"
                value={form.deliveryFee}
                onChange={(e) => setForm({ ...form, deliveryFee: Number(e.target.value) })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE4D6] text-sm"
              />
            </div>
          </div>

          <div className="pt-2 space-y-2.5 border-t border-[#EFE4D6]">
            <p className="text-xs font-semibold text-[#5E586F]">Уведомления CRM</p>
            <label className="flex items-center gap-2.5 text-sm text-[#13203A] cursor-pointer">
              <input
                type="checkbox"
                checked={form.notifyNewOrders}
                onChange={(e) => setForm({ ...form, notifyNewOrders: e.target.checked })}
                className="accent-[#1B2D4F]"
              />
              <span>Мгновенное оповещение о новых заказах с сайта</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-[#13203A] cursor-pointer">
              <input
                type="checkbox"
                checked={form.notifyLowStock}
                onChange={(e) => setForm({ ...form, notifyLowStock: e.target.checked })}
                className="accent-[#1B2D4F]"
              />
              <span>Предупреждать о критически низком остатке на складе</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setForm(settings);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#EFE4D6] text-xs font-semibold text-[#5E586F] hover:text-[#DC2626] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Сбросить демо-данные</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#14223D] to-[#233860] text-white text-xs font-semibold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Сохранить настройки</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-6 space-y-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]">
            <div>
              <h2 className="text-base font-bold text-[#13203A]">
                Ролевой доступ (Admin · Manager · Employee)
              </h2>
              <p className="text-xs text-[#6B6670]">
                Нажмите «Войти как», чтобы проверить права доступа для каждой роли в левом меню
              </p>
            </div>

            <div className="space-y-3">
              {employees.map((emp) => {
                const isCurrent = emp.id === activeEmployee.id;
                return (
                  <div
                    key={emp.id}
                    className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D49A3A]/80 hover:shadow-[0_14px_30px_-14px_rgba(201,151,62,0.26)] ${
                      isCurrent
                        ? 'bg-[#FDF8F1] border-[#D49A3A]'
                        : 'bg-white border-[#EFE4D6]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm text-[#13203A]">{emp.name}</p>
                        <span className="text-xs font-semibold text-[#C9973E]">
                          {emp.role}
                        </span>
                      </div>
                      <p className="text-xs text-[#6B6670]">{emp.email}</p>
                      <p className="text-[11px] text-[#5E586F] mt-1">
                        Доступ к разделам: {emp.permissions.join(', ')}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={!emp.active || isCurrent}
                        onClick={() => setActiveEmployeeId(emp.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF2E8] hover:bg-[#F2E4CE] disabled:opacity-50 text-xs font-semibold text-[#13203A] cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-[#C9973E]" />
                        <span>{isCurrent ? 'Активен' : 'Войти как'}</span>
                      </button>

                      {emp.role !== 'Admin' && (
                        <button
                          type="button"
                          onClick={() => toggleEmployeeActive(emp.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                            emp.active
                              ? 'bg-[#E8F8F0] text-[#20A464]'
                              : 'bg-[#FEE2E2] text-[#DC2626]'
                          }`}
                        >
                          {emp.active ? 'Включен' : 'Отключен'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleAddEmployee}
            className="lg:col-span-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#EFE4D6] p-5 space-y-3 h-fit transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#D49A3A]/75 hover:shadow-[0_18px_38px_-14px_rgba(201,151,62,0.28)]"
          >
            <h3 className="text-sm font-bold text-[#13203A]">Добавить сотрудника</h3>
            <input
              type="text"
              required
              value={empName}
              onChange={(e) => setEmpName(e.target.value)}
              placeholder="Имя сотрудника *"
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
            />
            <input
              type="email"
              value={empEmail}
              onChange={(e) => setEmpEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm"
            />
            <select
              value={empRole}
              onChange={(e) => setEmpRole(e.target.value as UserRole)}
              className="w-full px-3 py-2 rounded-xl border border-[#EFE4D6] text-sm bg-white"
            >
              <option value="Manager">Manager (Заказы, Клиенты, Товары, Склад)</option>
              <option value="Employee">Employee (Заказы, Склад)</option>
              <option value="Admin">Admin (Полный доступ)</option>
            </select>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1B2D4F] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Добавить в команду</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
