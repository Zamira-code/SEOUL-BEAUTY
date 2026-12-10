export type AppMode = 'storefront' | 'crm';

export type CrmPage =
  | 'dashboard'
  | 'orders'
  | 'customers'
  | 'products'
  | 'inventory'
  | 'marketing'
  | 'analytics'
  | 'settings';

export type ProductCategory = string;

export type OrderStatus =
  | 'Новый'
  | 'В обработке'
  | 'Доставляется'
  | 'Выполнен'
  | 'Отменен';

export type PaymentStatus = 'Оплачен' | 'Ожидает оплаты' | 'Возврат';

export type SalesChannel = 'Онлайн' | 'Instagram' | 'Telegram' | 'Другое';

export type CustomerSegment = 'VIP' | 'Постоянный' | 'Новый';

export type UserRole = 'Admin' | 'Manager' | 'Employee';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  oldPrice?: number;
  stock: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
  costPrice: number;
  volume: string;
  stock: number;
  minStock: number;
  image: string;
  gallery?: string[];
  variants?: ProductVariant[];
  description: string;
  ingredients: string;
  skinType: string;
  isBestseller?: boolean;
  isNew?: boolean;
  supplier: string;
  soldCount: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  description: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  brand: string;
  sku: string;
  variantLabel?: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  trackingCode: string;
  courierName?: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  city: string;
  channel: SalesChannel;
  status: OrderStatus;
  paymentMethod: 'Карта' | 'Наличные курьеру' | 'Элсом / MBank';
  paymentStatus: PaymentStatus;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  total: number;
  promoCode?: string;
  createdAt: string;
  note?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  segment: CustomerSegment;
  skinType: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
  notes: string;
  channel: SalesChannel;
}

export interface CustomerSession {
  customerId?: string;
  name: string;
  phone: string;
  email: string;
  city: string;
}

export interface PromoCode {
  id: string;
  code: string;
  title: string;
  discountPercent: number;
  minOrderAmount: number;
  usageCount: number;
  maxUsage: number;
  active: boolean;
  expiresAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  channel: SalesChannel;
  budget: number;
  revenueGenerated: number;
  conversions: number;
  status: 'Активна' | 'Запланирована' | 'Завершена';
  period: string;
}

export interface Supplier {
  id: string;
  name: string;
  country: string;
  contactPerson: string;
  phone: string;
  email: string;
  leadTimeDays: number;
}

export interface InventoryMovement {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  type: 'Приход' | 'Продажа' | 'Корректировка';
  reason: string;
  delta: number;
  resultingStock: number;
  createdAt: string;
}

export interface Expense {
  id: string;
  title: string;
  category: 'Закупка' | 'Маркетинг' | 'Логистика' | 'Аренда' | 'Зарплата' | 'Другое';
  amount: number;
  date: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: CrmPage[];
  active: boolean;
}

export interface StoreSettings {
  storeName: string;
  ownerName: string;
  ownerEmail: string;
  phone: string;
  address: string;
  instagram: string;
  telegram: string;
  currency: string;
  freeDeliveryThreshold: number;
  deliveryFee: number;
  notifyNewOrders: boolean;
  notifyLowStock: boolean;
  notifyDailyReport: boolean;
}

export interface CrmNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: 'order' | 'stock' | 'promo';
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  variantLabel?: string;
  unitPrice?: number;
}
