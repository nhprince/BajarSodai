// Mock data for development - will be replaced with API calls

import { Product, Category, StoreSettings } from '../types';

export const storeSettings: StoreSettings = {
  storeName: 'BajarSodai',
  storeNameBn: 'বাজারসদাই',
  phone: '+880 1XXX-XXXXXX',
  email: 'hello@bajarsodai.com',
  address: 'Dhaka, Bangladesh',
  deliveryChargeInsideDhaka: 6000, // 60 TK in poisa
  deliveryChargeOutsideDhaka: 12000, // 120 TK in poisa
  minOrderForFreeDelivery: 500000, // 5000 TK
};

export const categories: Category[] = [
  { id: 'cat-1', name: 'Electronics', nameBn: 'ইলেকট্রনিক্স', slug: 'electronics', sortOrder: 1, active: true },
  { id: 'cat-2', name: 'Fashion', nameBn: 'ফ্যাশন', slug: 'fashion', sortOrder: 2, active: true },
  { id: 'cat-3', name: 'Home & Living', nameBn: 'গৃহস্থালি', slug: 'home-living', sortOrder: 3, active: true },
  { id: 'cat-4', name: 'Beauty', nameBn: 'সৌন্দর্য', slug: 'beauty', sortOrder: 4, active: true },
  { id: 'cat-5', name: 'Groceries', nameBn: 'মুখকণ্ঠ', slug: 'groceries', sortOrder: 5, active: true },
  { id: 'cat-6', name: 'Sports', nameBn: 'খেলাধুলা', slug: 'sports', sortOrder: 6, active: true },
];

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Premium Wireless Headphones',
    nameBn: 'প্রিমিয়াম ওয়্যারলেস হেডফোন',
    description: 'High-quality wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound.',
    price: 450000, // 4500 TK
    salePrice: 399000, // 3990 TK
    categoryId: 'cat-1',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600',
    ],
    variants: [
      { name: 'Color', options: [{ name: 'Black', priceMod: 0 }, { name: 'White', priceMod: 0 }] },
    ],
    stock: 25,
    sku: 'WH-001',
    active: true,
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-01-15T10:00:00Z',
  },
  {
    id: 'prod-2',
    name: 'Smart Watch Pro',
    nameBn: 'স্মার্ট ওয়াচ প্রো',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and 7-day battery life.',
    price: 850000, // 8500 TK
    salePrice: 750000, // 7500 TK
    categoryId: 'cat-1',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600',
    ],
    variants: [
      { name: 'Size', options: [{ name: '40mm', priceMod: 0 }, { name: '44mm', priceMod: 5000 }] },
      { name: 'Color', options: [{ name: 'Silver', priceMod: 0 }, { name: 'Black', priceMod: 0 }] },
    ],
    stock: 15,
    sku: 'SW-002',
    active: true,
    createdAt: '2026-01-16T10:00:00Z',
    updatedAt: '2026-01-16T10:00:00Z',
  },
  {
    id: 'prod-3',
    name: 'Cotton Premium T-Shirt',
    nameBn: 'কটন প্রিমিয়াম টি-শার্ট',
    description: '100% organic cotton t-shirt with modern fit and lasting comfort.',
    price: 120000, // 1200 TK
    categoryId: 'cat-2',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
    ],
    variants: [
      { name: 'Size', options: [{ name: 'S', priceMod: 0 }, { name: 'M', priceMod: 0 }, { name: 'L', priceMod: 1000 }, { name: 'XL', priceMod: 1500 }] },
      { name: 'Color', options: [{ name: 'White', priceMod: 0 }, { name: 'Black', priceMod: 0 }, { name: 'Navy', priceMod: 500 }] },
    ],
    stock: 100,
    sku: 'TS-003',
    active: true,
    createdAt: '2026-01-17T10:00:00Z',
    updatedAt: '2026-01-17T10:00:00Z',
  },
  {
    id: 'prod-4',
    name: 'Modern Table Lamp',
    nameBn: 'মডার্ন টেবিল ল্যাম্প',
    description: 'Elegant LED table lamp with adjustable brightness and color temperature.',
    price: 280000, // 2800 TK
    salePrice: 240000, // 2400 TK
    categoryId: 'cat-3',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
    ],
    variants: [],
    stock: 30,
    sku: 'TL-004',
    active: true,
    createdAt: '2026-01-18T10:00:00Z',
    updatedAt: '2026-01-18T10:00:00Z',
  },
  {
    id: 'prod-5',
    name: 'Organic Face Serum',
    nameBn: 'অর্গানিক ফেস সেরাম',
    description: 'Vitamin C serum with hyaluronic acid for glowing, youthful skin.',
    price: 180000, // 1800 TK
    categoryId: 'cat-4',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600',
    ],
    variants: [
      { name: 'Size', options: [{ name: '15ml', priceMod: 0 }, { name: '30ml', priceMod: 8000 }] },
    ],
    stock: 50,
    sku: 'FS-005',
    active: true,
    createdAt: '2026-01-19T10:00:00Z',
    updatedAt: '2026-01-19T10:00:00Z',
  },
  {
    id: 'prod-6',
    name: 'Running Shoes Ultra',
    nameBn: 'রানিং শুজ আল্ট্রা',
    description: 'Lightweight running shoes with responsive cushioning and breathable mesh.',
    price: 550000, // 5500 TK
    salePrice: 480000, // 4800 TK
    categoryId: 'cat-6',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    ],
    variants: [
      { name: 'Size', options: [{ name: '8', priceMod: 0 }, { name: '9', priceMod: 0 }, { name: '10', priceMod: 0 }] },
      { name: 'Color', options: [{ name: 'Red', priceMod: 0 }, { name: 'Blue', priceMod: 0 }] },
    ],
    stock: 40,
    sku: 'RS-006',
    active: true,
    createdAt: '2026-01-20T10:00:00Z',
    updatedAt: '2026-01-20T10:00:00Z',
  },
  {
    id: 'prod-7',
    name: 'Stainless Steel Water Bottle',
    nameBn: 'স্টেইনলেস স্টিল পানির বোতল',
    description: 'Double-wall insulated bottle, keeps drinks cold 24h or hot 12h.',
    price: 95000, // 950 TK
    categoryId: 'cat-3',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
    ],
    variants: [
      { name: 'Color', options: [{ name: 'Silver', priceMod: 0 }, { name: 'Black', priceMod: 500 }] },
    ],
    stock: 200,
    sku: 'WB-007',
    active: true,
    createdAt: '2026-01-21T10:00:00Z',
    updatedAt: '2026-01-21T10:00:00Z',
  },
  {
    id: 'prod-8',
    name: 'Premium Coffee Beans 500g',
    nameBn: 'প্রিমিয়াম কফি বিনস ৫০০ গ্রাম',
    description: 'Single-origin Arabica beans, medium roast, freshly packed.',
    price: 140000, // 1400 TK
    categoryId: 'cat-5',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600',
    ],
    variants: [
      { name: 'Grind', options: [{ name: 'Whole Bean', priceMod: 0 }, { name: 'Ground', priceMod: 0 }] },
    ],
    stock: 80,
    sku: 'CB-008',
    active: true,
    createdAt: '2026-01-22T10:00:00Z',
    updatedAt: '2026-01-22T10:00:00Z',
  },
];

// Bangladesh districts for delivery
export const districts = [
  'Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Sylhet', 'Barisal', 'Rangpur', 'Mymensingh',
  'Comilla', 'Gazipur', 'Narayanganj', 'Tangail', 'Kushtia', 'Jessore', 'Dinajpur',
  'Bogra', 'Pabna', 'Habiganj', 'Moulvibazar', 'Sunamganj', 'Cox\'s Bazar', 'Noakhali',
  'Feni', 'Lakshmipur', 'Chandpur', 'Brahmanbaria', 'Narsingdi', 'Faridpur',
  'Madaripur', 'Shariatpur', 'Rajbari', 'Manikganj', 'Munshiganj', 'Natore',
  'Naogaon', 'Nawabganj', 'Chapainawabganj', 'Thakurgaon', 'Panchagarh', 'Nilphamari',
  'Lalmonirhat', 'Kurigram', 'Gaibandha', 'Joypurhat', 'Bagerhat', 'Satkhira',
  'Barguna', 'Patuakhali', 'Pirojpur', 'Jhalokati', 'Bhola', 'Sirajganj',
];

export function formatPrice(poisa: number): string {
  const taka = poisa / 100;
  return `৳${taka.toLocaleString('en-BD')}`;
}
