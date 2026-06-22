// Types for the entire application

export interface Product {
  id: string;
  name: string;
  nameBn?: string;
  description: string;
  price: number; // in poisa
  salePrice?: number;
  categoryId: string;
  images: string[];
  variants: ProductVariant[];
  stock: number;
  sku: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  name: string; // e.g. "Size", "Color"
  options: {
    name: string; // e.g. "L", "Red"
    priceMod: number;
  }[];
}

export interface Category {
  id: string;
  name: string;
  nameBn?: string;
  slug: string;
  image?: string;
  parentId?: string;
  sortOrder: number;
  active: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: { name: string; option: string };
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  district: string;
  city?: string;
  postalCode?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  paymentStatus: 'pending' | 'paid' | 'failed';
  orderStatus: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  variant?: string;
}

export interface AdminUser {
  id: string;
  username: string;
  role: 'admin' | 'staff';
}

export interface StoreSettings {
  storeName: string;
  storeNameBn: string;
  phone: string;
  email: string;
  address: string;
  deliveryChargeInsideDhaka: number;
  deliveryChargeOutsideDhaka: number;
  minOrderForFreeDelivery: number;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  totalProducts: number;
  recentOrders: Order[];
}

export type Language = 'en' | 'bn';
