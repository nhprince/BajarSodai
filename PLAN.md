# BajarSodai — E-Commerce Platform

## Architecture Overview

```
bajarsodai/
├── frontend/          # Vite + React + Tailwind (Cloudflare Pages)
├── backend/           # Cloudflare Workers + D1 + R2 (future)
├── admin/             # Admin panel (separate Pages project)
├── shared/            # Shared types, utils, constants
├── package.json       # Turborepo root
└── README.md
```

## Tech Stack

- **Frontend:** Vite + React 18 + TypeScript + Tailwind CSS v3
- **Backend:** Cloudflare Workers (serverless)
- **Database:** Cloudflare D1 (SQLite)
- **Storage:** Cloudflare R2 (when available) / Telegram Bridge (current)
- **Auth:** PIN-based (admin) + session tokens (customers)
- **Deployment:** Cloudflare Pages (frontend) + Workers (API)
- **Payments:** bKash / Nagad (Bangladesh payment gateways)

## Core Features

### 1. Product Management
- Product listing with categories, filters, search
- Product detail page with image gallery
- Variants (size, color, etc.)
- Stock management
- Price / sale price

### 2. Shopping Cart
- Session-based cart (localStorage + sync)
- Cart persistence across pages
- Quantity management
- Real-time total calculation

### 3. Checkout & Orders
- Guest checkout (no login required)
- Order form (name, phone, address, district)
- Cash on Delivery (COD) default
- bKash/Nagad payment (future)
- Order confirmation with tracking

### 4. Admin Panel
- PIN-protected access (PIN: 1982)
- Dashboard with sales stats
- Product CRUD (add/edit/delete)
- Order management (status updates)
- Inventory tracking
- Customer list

### 5. Bangladesh-Specific
- District-based delivery zones
- bKash/Nagad payment integration
- Bangla language support (BN/EN toggle)
- Taka currency (৳)
- Delivery charge by district

### 6. UI/UX
- Dark theme (#0a0a0f bg) with glassmorphism
- Mobile-first responsive design
- Gradient accents (indigo→purple)
- Micro-animations, glow-on-hover
- Fast loading (< 2s)
- SEO optimized

## Database Schema (D1)

```sql
-- Products
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_bn TEXT,
  description TEXT,
  price INTEGER NOT NULL, -- in poisa (1/100 Taka)
  sale_price INTEGER,
  category_id TEXT,
  images TEXT, -- JSON array of image URLs
  variants TEXT, -- JSON: [{name, options: [{name, price_mod}]}]
  stock INTEGER DEFAULT 0,
  sku TEXT,
  active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Categories
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_bn TEXT,
  slug TEXT UNIQUE,
  image TEXT,
  parent_id TEXT,
  sort_order INTEGER DEFAULT 0,
  active INTEGER DEFAULT 1
);

-- Orders
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  order_number TEXT UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  district TEXT NOT NULL,
  city TEXT,
  postal_code TEXT,
  items TEXT NOT NULL, -- JSON: [{product_id, name, price, qty, variant}]
  subtotal INTEGER NOT NULL,
  delivery_charge INTEGER DEFAULT 0,
  total INTEGER NOT NULL,
  payment_method TEXT DEFAULT 'cod',
  payment_status TEXT DEFAULT 'pending',
  order_status TEXT DEFAULT 'pending',
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Admin users
CREATE TABLE admins (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'admin',
  created_at TEXT DEFAULT (datetime('now'))
);

-- Settings
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT
);
```

## API Endpoints

```
GET    /api/products              -- List products (paginated, filterable)
GET    /api/products/:id          -- Product detail
GET    /api/categories            -- List categories
POST   /api/orders                -- Create order
GET    /api/orders/:id            -- Order detail
POST   /api/auth/login            -- Admin login
POST   /api/auth/logout           -- Admin logout
GET    /api/admin/products        -- Admin: product list
POST   /api/admin/products        -- Admin: create product
PUT    /api/admin/products/:id    -- Admin: update product
DELETE /api/admin/products/:id    -- Admin: delete product
GET    /api/admin/orders          -- Admin: order list
PUT    /api/admin/orders/:id      -- Admin: update order status
GET    /api/admin/stats           -- Admin: dashboard stats
```

## Pages

```
/                    -- Home (hero, featured products, categories)
/products            -- Product listing with filters
/products/:slug      -- Product detail
/cart                -- Shopping cart
/checkout            -- Checkout form
/order/:id           -- Order confirmation/tracking
/about               -- About page
/contact             -- Contact page
/admin/login         -- Admin login
/admin               -- Dashboard
/admin/products      -- Product management
/admin/orders        -- Order management
/admin/settings      -- Store settings
```

## Implementation Plan

### Phase 1: Project Setup
- [ ] Initialize Vite + React + TypeScript
- [ ] Configure Tailwind CSS v3 with custom theme
- [ ] Set up project structure
- [ ] Create shared components (Button, Input, Modal, etc.)
- [ ] Set up routing (React Router)

### Phase 2: Database & API
- [ ] Create D1 database with schema
- [ ] Set up Cloudflare Workers
- [ ] Implement product API
- [ ] Implement order API
- [ ] Implement auth API

### Phase 3: Frontend - Public Pages
- [ ] Home page (hero, featured, categories)
- [ ] Product listing page
- [ ] Product detail page
- [ ] Cart page
- [ ] Checkout page
- [ ] Order confirmation

### Phase 4: Admin Panel
- [ ] Admin login page
- [ ] Dashboard
- [ ] Product CRUD
- [ ] Order management
- [ ] Settings

### Phase 5: Polish & Deploy
- [ ] Responsive testing
- [ ] Performance optimization
- [ ] Deploy to Cloudflare Pages
- [ ] Set up custom domain
- [ ] GitHub sync
