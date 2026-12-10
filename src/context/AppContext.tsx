import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CAMPAIGNS,
  INITIAL_CATEGORIES,
  INITIAL_CUSTOMERS,
  INITIAL_EMPLOYEES,
  INITIAL_EXPENSES,
  INITIAL_INVENTORY_MOVEMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_PROMOS,
  INITIAL_SETTINGS,
  INITIAL_SUPPLIERS,
} from '../data/seedData';
import {
  AppMode,
  Campaign,
  CartItem,
  CategoryItem,
  CrmNotification,
  CrmPage,
  Customer,
  CustomerSession,
  Employee,
  Expense,
  InventoryMovement,
  Order,
  OrderStatus,
  PaymentStatus,
  Product,
  PromoCode,
  SalesChannel,
  StoreSettings,
  Supplier,
} from '../types';

const STORAGE_KEY = 'seoul_beauty_crm_state_v2';

interface PersistedState {
  products: Product[];
  categories: CategoryItem[];
  orders: Order[];
  customers: Customer[];
  promoCodes: PromoCode[];
  campaigns: Campaign[];
  suppliers: Supplier[];
  inventoryMovements: InventoryMovement[];
  expenses: Expense[];
  employees: Employee[];
  activeEmployeeId: string;
  customerSession: CustomerSession | null;
  settings: StoreSettings;
  notifications: CrmNotification[];
  cart: CartItem[];
  wishlist: string[];
}

interface CheckoutPayload {
  customerName: string;
  customerPhone: string;
  email: string;
  city: string;
  address: string;
  paymentMethod: Order['paymentMethod'];
  channel: SalesChannel;
  promoCode?: string;
  note?: string;
}

interface ManualOrderPayload {
  customerId?: string;
  customerName: string;
  customerPhone: string;
  city: string;
  address: string;
  channel: SalesChannel;
  paymentMethod: Order['paymentMethod'];
  items: { productId: string; quantity: number; variantLabel?: string }[];
  discountAmount: number;
  note?: string;
}

export interface AppContextValue {
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  crmPage: CrmPage;
  setCrmPage: (page: CrmPage) => void;

  products: Product[];
  categories: CategoryItem[];
  orders: Order[];
  customers: Customer[];
  promoCodes: PromoCode[];
  campaigns: Campaign[];
  suppliers: Supplier[];
  inventoryMovements: InventoryMovement[];
  expenses: Expense[];
  employees: Employee[];
  activeEmployee: Employee;
  setActiveEmployeeId: (id: string) => void;
  customerSession: CustomerSession | null;
  loginCustomer: (session: CustomerSession) => void;
  logoutCustomer: () => void;
  settings: StoreSettings;
  notifications: CrmNotification[];
  cart: CartItem[];
  wishlist: string[];

  // Storefront actions
  addToCart: (
    productId: string,
    quantity?: number,
    variantLabel?: string,
    unitPrice?: number
  ) => void;
  updateCartQuantity: (productId: string, quantity: number, variantLabel?: string) => void;
  removeFromCart: (productId: string, variantLabel?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  placeStorefrontOrder: (payload: CheckoutPayload) => Order;

  // CRM actions
  createManualOrder: (payload: ManualOrderPayload) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderPaymentStatus: (orderId: string, paymentStatus: PaymentStatus) => void;
  addCustomer: (customer: Omit<Customer, 'id'>) => void;
  updateCustomer: (customer: Customer) => void;
  addProduct: (product: Omit<Product, 'id' | 'soldCount'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addCategory: (category: Omit<CategoryItem, 'id'>) => void;
  deleteCategory: (categoryId: string) => void;
  adjustStock: (productId: string, delta: number, reason?: string) => void;
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  toggleEmployeeActive: (employeeId: string) => void;
  addPromoCode: (promo: Omit<PromoCode, 'id' | 'usageCount'>) => void;
  togglePromoStatus: (promoId: string) => void;
  addCampaign: (campaign: Omit<Campaign, 'id'>) => void;
  updateSettings: (settings: StoreSettings) => void;
  markNotificationsRead: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function getDefaultState(): PersistedState {
  return {
    products: INITIAL_PRODUCTS,
    categories: INITIAL_CATEGORIES,
    orders: INITIAL_ORDERS,
    customers: INITIAL_CUSTOMERS,
    promoCodes: INITIAL_PROMOS,
    campaigns: INITIAL_CAMPAIGNS,
    suppliers: INITIAL_SUPPLIERS,
    inventoryMovements: INITIAL_INVENTORY_MOVEMENTS,
    expenses: INITIAL_EXPENSES,
    employees: INITIAL_EMPLOYEES,
    activeEmployeeId: INITIAL_EMPLOYEES[0].id,
    customerSession: null,
    settings: INITIAL_SETTINGS,
    notifications: INITIAL_NOTIFICATIONS,
    cart: [],
    wishlist: ['prod-1', 'prod-3'],
  };
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.products && parsed.orders && parsed.customers) {
        const defaults = getDefaultState();
        return {
          ...defaults,
          ...parsed,
          categories: parsed.categories ?? defaults.categories,
          suppliers: parsed.suppliers ?? defaults.suppliers,
          inventoryMovements: parsed.inventoryMovements ?? defaults.inventoryMovements,
          expenses: parsed.expenses ?? defaults.expenses,
          employees: parsed.employees ?? defaults.employees,
          activeEmployeeId: parsed.activeEmployeeId ?? defaults.activeEmployeeId,
          customerSession: parsed.customerSession ?? null,
        };
      }
    }
  } catch {
    // ignore corrupted local storage
  }
  return getDefaultState();
}

function formatNowShort() {
  const now = new Date();
  return `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [appMode, setAppMode] = useState<AppMode>('storefront');
  const [crmPage, setCrmPage] = useState<CrmPage>('dashboard');
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota error
    }
  }, [state]);

  const activeEmployee =
    state.employees.find((e) => e.id === state.activeEmployeeId) ?? state.employees[0];

  const setActiveEmployeeId = (id: string) => {
    setState((prev) => {
      const nextEmp = prev.employees.find((e) => e.id === id);
      if (nextEmp && !nextEmp.permissions.includes(crmPage)) {
        setCrmPage(nextEmp.permissions[0] ?? 'dashboard');
      }
      return { ...prev, activeEmployeeId: id };
    });
  };

  const loginCustomer = (session: CustomerSession) => {
    setState((prev) => {
      const matched = prev.customers.find(
        (c) =>
          c.phone.replace(/\D/g, '') === session.phone.replace(/\D/g, '') ||
          (session.email && c.email.toLowerCase() === session.email.toLowerCase())
      );
      return {
        ...prev,
        customerSession: {
          ...session,
          customerId: matched?.id,
        },
      };
    });
  };

  const logoutCustomer = () => {
    setState((prev) => ({ ...prev, customerSession: null }));
  };

  const addToCart = (
    productId: string,
    quantity = 1,
    variantLabel?: string,
    unitPrice?: number
  ) => {
    setState((prev) => {
      const existing = prev.cart.find(
        (item) =>
          item.productId === productId &&
          (item.variantLabel ?? '') === (variantLabel ?? '')
      );
      const nextCart = existing
        ? prev.cart.map((item) =>
            item.productId === productId &&
            (item.variantLabel ?? '') === (variantLabel ?? '')
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...prev.cart, { productId, quantity, variantLabel, unitPrice }];
      return { ...prev, cart: nextCart };
    });
  };

  const updateCartQuantity = (
    productId: string,
    quantity: number,
    variantLabel?: string
  ) => {
    setState((prev) => ({
      ...prev,
      cart:
        quantity <= 0
          ? prev.cart.filter(
              (item) =>
                !(
                  item.productId === productId &&
                  (variantLabel === undefined ||
                    (item.variantLabel ?? '') === (variantLabel ?? ''))
                )
            )
          : prev.cart.map((item) =>
              item.productId === productId &&
              (variantLabel === undefined ||
                (item.variantLabel ?? '') === (variantLabel ?? ''))
                ? { ...item, quantity }
                : item
            ),
    }));
  };

  const removeFromCart = (productId: string, variantLabel?: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter(
        (item) =>
          !(
            item.productId === productId &&
            (variantLabel === undefined ||
              (item.variantLabel ?? '') === (variantLabel ?? ''))
          )
      ),
    }));
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [] }));
  };

  const toggleWishlist = (productId: string) => {
    setState((prev) => {
      const exists = prev.wishlist.includes(productId);
      return {
        ...prev,
        wishlist: exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [...prev.wishlist, productId],
      };
    });
  };

  const placeStorefrontOrder = (payload: CheckoutPayload): Order => {
    const items = state.cart
      .map((ci) => {
        const prod = state.products.find((p) => p.id === ci.productId);
        if (!prod) return null;
        const matchedVariant = ci.variantLabel
          ? prod.variants?.find((v) => v.label === ci.variantLabel)
          : undefined;
        const price = ci.unitPrice ?? matchedVariant?.price ?? prod.price;
        return {
          productId: prod.id,
          productName: prod.name,
          brand: prod.brand,
          sku: prod.sku,
          variantLabel: ci.variantLabel,
          quantity: ci.quantity,
          price,
          image: prod.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const matchedPromo = payload.promoCode
      ? state.promoCodes.find(
          (p) =>
            p.active &&
            p.code.toUpperCase() === payload.promoCode!.trim().toUpperCase() &&
            subtotal >= p.minOrderAmount &&
            p.usageCount < p.maxUsage
        )
      : undefined;

    const discountAmount = matchedPromo
      ? Math.round((subtotal * matchedPromo.discountPercent) / 100)
      : 0;
    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const deliveryFee =
      afterDiscount >= state.settings.freeDeliveryThreshold
        ? 0
        : state.settings.deliveryFee;
    const total = afterDiscount + deliveryFee;

    const nextNumber = 1049 + state.orders.length;
    const orderId = `ord-${Date.now()}`;
    const orderNumber = `#SB-${nextNumber}`;
    const trackingCode = `SB-TRK-${nextNumber}`;
    const nowIso = new Date().toISOString();

    const existingCustomer = state.customers.find(
      (c) =>
        c.phone.replace(/\D/g, '') === payload.customerPhone.replace(/\D/g, '') ||
        (payload.email && c.email.toLowerCase() === payload.email.toLowerCase())
    );
    const customerId = existingCustomer ? existingCustomer.id : `cust-${Date.now()}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      trackingCode,
      courierName: payload.city === 'Бишкек' ? 'Эрлан (Курьер Бишкек)' : `СДЭК (${payload.city})`,
      customerId,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      address: payload.address,
      city: payload.city,
      channel: payload.channel,
      status: 'Новый',
      paymentMethod: payload.paymentMethod,
      paymentStatus:
        payload.paymentMethod === 'Наличные курьеру' ? 'Ожидает оплаты' : 'Оплачен',
      items,
      subtotal,
      discountAmount,
      deliveryFee,
      total,
      promoCode: matchedPromo?.code,
      createdAt: nowIso,
      note: payload.note,
    };

    setState((prev) => {
      const newMovements: InventoryMovement[] = [];
      const updatedProducts = prev.products.map((prod) => {
        const prodOrderedQty = items
          .filter((i) => i.productId === prod.id)
          .reduce((s, i) => s + i.quantity, 0);
        if (prodOrderedQty === 0) return prod;
        const resultingStock = Math.max(0, prod.stock - prodOrderedQty);
        newMovements.push({
          id: `mov-${Date.now()}-${prod.id}`,
          productId: prod.id,
          productName: prod.name,
          sku: prod.sku,
          type: 'Продажа',
          reason: `Онлайн-заказ ${orderNumber}`,
          delta: -prodOrderedQty,
          resultingStock,
          createdAt: formatNowShort(),
        });
        return {
          ...prod,
          stock: resultingStock,
          soldCount: prod.soldCount + prodOrderedQty,
        };
      });

      const updatedCustomers = existingCustomer
        ? prev.customers.map((c) =>
            c.id === existingCustomer.id
              ? {
                  ...c,
                  ordersCount: c.ordersCount + 1,
                  totalSpent: c.totalSpent + total,
                  lastOrderDate: nowIso.slice(0, 10),
                  segment:
                    c.totalSpent + total >= 20000
                      ? 'VIP'
                      : c.ordersCount + 1 >= 3
                        ? 'Постоянный'
                        : c.segment,
                }
              : c
          )
        : [
            {
              id: customerId,
              name: payload.customerName,
              phone: payload.customerPhone,
              email: payload.email || 'client@seoulbeauty.kg',
              city: payload.city,
              segment: 'Новый' as const,
              skinType: 'Не указан',
              ordersCount: 1,
              totalSpent: total,
              lastOrderDate: nowIso.slice(0, 10),
              notes: 'Оформлен заказ через интернет-магазин SEOUL BEAUTY',
              channel: payload.channel,
            },
            ...prev.customers,
          ];

      const updatedPromos = matchedPromo
        ? prev.promoCodes.map((p) =>
            p.id === matchedPromo.id ? { ...p, usageCount: p.usageCount + 1 } : p
          )
        : prev.promoCodes;

      const newNotif: CrmNotification = {
        id: `notif-${Date.now()}`,
        title: `Новый заказ ${orderNumber}`,
        description: `${payload.customerName} оформил(а) заказ на ${total.toLocaleString('ru-RU')} сом`,
        time: 'Только что',
        read: false,
        type: 'order',
      };

      return {
        ...prev,
        products: updatedProducts,
        orders: [newOrder, ...prev.orders],
        customers: updatedCustomers,
        promoCodes: updatedPromos,
        inventoryMovements: [...newMovements, ...prev.inventoryMovements],
        notifications: [newNotif, ...prev.notifications],
        cart: [],
      };
    });

    return newOrder;
  };

  const createManualOrder = (payload: ManualOrderPayload): Order => {
    const items = payload.items
      .map((ci) => {
        const prod = state.products.find((p) => p.id === ci.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          productName: prod.name,
          brand: prod.brand,
          sku: prod.sku,
          variantLabel: ci.variantLabel,
          quantity: ci.quantity,
          price: prod.price,
          image: prod.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const afterDiscount = Math.max(0, subtotal - payload.discountAmount);
    const deliveryFee =
      afterDiscount >= state.settings.freeDeliveryThreshold
        ? 0
        : state.settings.deliveryFee;
    const total = afterDiscount + deliveryFee;

    const nextNumber = 1049 + state.orders.length;
    const orderNumber = `#SB-${nextNumber}`;
    const trackingCode = `SB-TRK-${nextNumber}`;
    const nowIso = new Date().toISOString();
    const customerId = payload.customerId || `cust-${Date.now()}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      trackingCode,
      courierName: payload.city === 'Бишкек' ? 'Нурбек (Курьер Бишкек)' : `СДЭК (${payload.city})`,
      customerId,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      address: payload.address,
      city: payload.city,
      channel: payload.channel,
      status: 'Новый',
      paymentMethod: payload.paymentMethod,
      paymentStatus:
        payload.paymentMethod === 'Наличные курьеру' ? 'Ожидает оплаты' : 'Оплачен',
      items,
      subtotal,
      discountAmount: payload.discountAmount,
      deliveryFee,
      total,
      createdAt: nowIso,
      note: payload.note,
    };

    setState((prev) => {
      const newMovements: InventoryMovement[] = [];
      const updatedProducts = prev.products.map((prod) => {
        const ordered = items.find((i) => i.productId === prod.id);
        if (!ordered) return prod;
        const resultingStock = Math.max(0, prod.stock - ordered.quantity);
        newMovements.push({
          id: `mov-${Date.now()}-${prod.id}`,
          productId: prod.id,
          productName: prod.name,
          sku: prod.sku,
          type: 'Продажа',
          reason: `Заказ ${orderNumber} (${payload.channel})`,
          delta: -ordered.quantity,
          resultingStock,
          createdAt: formatNowShort(),
        });
        return {
          ...prod,
          stock: resultingStock,
          soldCount: prod.soldCount + ordered.quantity,
        };
      });

      const existing = prev.customers.find((c) => c.id === payload.customerId);
      const updatedCustomers = existing
        ? prev.customers.map((c) =>
            c.id === existing.id
              ? {
                  ...c,
                  ordersCount: c.ordersCount + 1,
                  totalSpent: c.totalSpent + total,
                  lastOrderDate: nowIso.slice(0, 10),
                }
              : c
          )
        : [
            {
              id: customerId,
              name: payload.customerName,
              phone: payload.customerPhone,
              email: 'client@seoulbeauty.kg',
              city: payload.city,
              segment: 'Новый' as const,
              skinType: 'Не указан',
              ordersCount: 1,
              totalSpent: total,
              lastOrderDate: nowIso.slice(0, 10),
              notes: `Заказ через ${payload.channel}`,
              channel: payload.channel,
            },
            ...prev.customers,
          ];

      return {
        ...prev,
        products: updatedProducts,
        orders: [newOrder, ...prev.orders],
        customers: updatedCustomers,
        inventoryMovements: [...newMovements, ...prev.inventoryMovements],
      };
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  };

  const updateOrderPaymentStatus = (orderId: string, paymentStatus: PaymentStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, paymentStatus } : o
      ),
    }));
  };

  const addCustomer = (customer: Omit<Customer, 'id'>) => {
    setState((prev) => ({
      ...prev,
      customers: [{ ...customer, id: `cust-${Date.now()}` }, ...prev.customers],
    }));
  };

  const updateCustomer = (customer: Customer) => {
    setState((prev) => ({
      ...prev,
      customers: prev.customers.map((c) => (c.id === customer.id ? customer : c)),
    }));
  };

  const addProduct = (product: Omit<Product, 'id' | 'soldCount'>) => {
    setState((prev) => ({
      ...prev,
      products: [
        { ...product, id: `prod-${Date.now()}`, soldCount: 0 },
        ...prev.products,
      ],
    }));
  };

  const updateProduct = (product: Product) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === product.id ? product : p)),
    }));
  };

  const deleteProduct = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  };

  const addCategory = (category: Omit<CategoryItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      categories: [...prev.categories, { ...category, id: `cat-${Date.now()}` }],
    }));
  };

  const deleteCategory = (categoryId: string) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== categoryId),
    }));
  };

  const adjustStock = (productId: string, delta: number, reason?: string) => {
    setState((prev) => {
      const target = prev.products.find((p) => p.id === productId);
      if (!target) return prev;
      const resultingStock = Math.max(0, target.stock + delta);
      const movement: InventoryMovement = {
        id: `mov-${Date.now()}`,
        productId: target.id,
        productName: target.name,
        sku: target.sku,
        type: delta > 0 ? 'Приход' : 'Корректировка',
        reason: reason || (delta > 0 ? 'Пополнение склада' : 'Ручное списание'),
        delta,
        resultingStock,
        createdAt: formatNowShort(),
      };
      return {
        ...prev,
        products: prev.products.map((p) =>
          p.id === productId ? { ...p, stock: resultingStock } : p
        ),
        inventoryMovements: [movement, ...prev.inventoryMovements],
      };
    });
  };

  const addSupplier = (supplier: Omit<Supplier, 'id'>) => {
    setState((prev) => ({
      ...prev,
      suppliers: [{ ...supplier, id: `sup-${Date.now()}` }, ...prev.suppliers],
    }));
  };

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setState((prev) => ({
      ...prev,
      expenses: [{ ...expense, id: `exp-${Date.now()}` }, ...prev.expenses],
    }));
  };

  const addEmployee = (employee: Omit<Employee, 'id'>) => {
    setState((prev) => ({
      ...prev,
      employees: [...prev.employees, { ...employee, id: `emp-${Date.now()}` }],
    }));
  };

  const toggleEmployeeActive = (employeeId: string) => {
    setState((prev) => ({
      ...prev,
      employees: prev.employees.map((e) =>
        e.id === employeeId ? { ...e, active: !e.active } : e
      ),
    }));
  };

  const addPromoCode = (promo: Omit<PromoCode, 'id' | 'usageCount'>) => {
    setState((prev) => ({
      ...prev,
      promoCodes: [
        { ...promo, id: `promo-${Date.now()}`, usageCount: 0 },
        ...prev.promoCodes,
      ],
    }));
  };

  const togglePromoStatus = (promoId: string) => {
    setState((prev) => ({
      ...prev,
      promoCodes: prev.promoCodes.map((p) =>
        p.id === promoId ? { ...p, active: !p.active } : p
      ),
    }));
  };

  const addCampaign = (campaign: Omit<Campaign, 'id'>) => {
    setState((prev) => ({
      ...prev,
      campaigns: [{ ...campaign, id: `camp-${Date.now()}` }, ...prev.campaigns],
    }));
  };

  const updateSettings = (settings: StoreSettings) => {
    setState((prev) => ({ ...prev, settings }));
  };

  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const resetDemoData = () => {
    const fresh = getDefaultState();
    setState(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  };

  return (
    <AppContext.Provider
      value={{
        appMode,
        setAppMode,
        crmPage,
        setCrmPage,
        products: state.products,
        categories: state.categories,
        orders: state.orders,
        customers: state.customers,
        promoCodes: state.promoCodes,
        campaigns: state.campaigns,
        suppliers: state.suppliers,
        inventoryMovements: state.inventoryMovements,
        expenses: state.expenses,
        employees: state.employees,
        activeEmployee,
        setActiveEmployeeId,
        customerSession: state.customerSession,
        loginCustomer,
        logoutCustomer,
        settings: state.settings,
        notifications: state.notifications,
        cart: state.cart,
        wishlist: state.wishlist,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        placeStorefrontOrder,
        createManualOrder,
        updateOrderStatus,
        updateOrderPaymentStatus,
        addCustomer,
        updateCustomer,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        deleteCategory,
        adjustStock,
        addSupplier,
        addExpense,
        addEmployee,
        toggleEmployeeActive,
        addPromoCode,
        togglePromoStatus,
        addCampaign,
        updateSettings,
        markNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
