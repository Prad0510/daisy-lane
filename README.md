# daisy lane.

A festive boutique women's fashion shopping flow built with **React** and **Vite**, covering product discovery through bag management, coupons, mocked checkout, order confirmation, and a local prototype account.

---

## Screens & Flow

1. **Product Listing (`/`)** — `src/pages/Products.jsx`
   - 18 products (regular edit, **Christmas Sale** partywear, and full-price **New Arrivals**).
   - Category filters (`All`, `Christmas Sale`, `New Arrivals`, `Dresses`, `Tops`), sorting (`Featured`, `Price: Low to High`, `Price: High to Low`, `Best Discount`), initial skeleton loader, and empty state.
   - Size selection directly on each card, wishlist toggle, and an animated **Added to bag** toast notification (`BagToast.jsx`).

2. **Shopping Bag (`/bag`)** — `src/pages/Bag.jsx`
   - Live quantity stepper, inline **size selector** (merges quantities automatically if that size is already in the bag), and item removal.
   - Full price breakdown: Total MRP, Product discount, Coupon discount, Delivery fee (free at `₹999+`, otherwise `₹49` with *"Add ₹X more for free delivery"*), and Amount payable.
   - Inline manual coupon entry with validation and a link to browse all offers.

3. **Coupons (`/coupons`)** — `src/pages/Coupons.jsx`
   - 9 flat and percentage-with-cap coupons across **Christmas Offers**, **New Arrivals**, and **Everyday** tiers.
   - Clear availability status and exact unlock reasons (scope, minimum order, expiry), plus manual code entry with validation and auto-revalidation when the bag changes.

4. **Checkout & Payment (`/checkout`)** — `src/pages/Checkout.jsx`
   - Editable delivery address synced with the local profile.
   - Mocked payment methods:
     - **UPI** (Google Pay, PhonePe, Paytm + UPI ID format validation; enter `fail@upi` to test payment failure & retry).
     - **Credit / Debit Card** (4-digit grouping, `MM/YY` expiry check, CVV, cardholder name, Visa / Mastercard / RuPay detection; CVV `000` or `0000` simulates a bank decline).
     - **Net Banking** (popular quick-pick buttons + full bank dropdown).
     - **Cash on Delivery** (automatically disabled for orders `₹5,000` and above).
   - **Pay** button stays disabled until the active payment method is valid and blocks double-taps while processing. Includes a sticky mobile pay bar (`≤ 960px`).

5. **Order Success (`/success`)** — `src/pages/Success.jsx`
   - Animated confirmation header, Order ID, payment method, date/time, delivery address, itemized summary, price breakdown, and live `OrderTimeline`.
   - **Download receipt** (`.txt`) and **Share receipt** (Web Share API with clipboard fallback).

6. **Prototype Account (`/account`)** — `src/pages/Account.jsx`
   - Local-only order history with expandable details, `OrderTimeline`, **Cancel order** (with optional reason), **Buy again**, persisted **Wishlist**, editable **Profile & Address**, and **Reset demo**.

---

## Stack Choice

| Layer | Choice | Why |
|---|---|---|
| **UI Library** | React 19 (`react`, `react-dom`) | Component-driven UI with fast hooks-based state updates and clean separation between pages and reusable cards. |
| **Build Tool** | Vite 8 (`@vitejs/plugin-react`) | Near-instant HMR during development and optimized production asset bundling. |
| **Routing** | React Router DOM v7 | Declarative client-side routing across `/`, `/bag`, `/coupons`, `/checkout`, `/success`, and `/account`. |
| **State Management** | React Context + `useReducer` (`ShopContext.jsx`) | Predictable, zero-dependency global state for bag, coupons, orders, wishlist, profile, and toast notifications—kept in sync across all routes and browser tabs. |
| **Persistence** | `localStorage` & `sessionStorage` | Survives page refreshes and browser restarts without needing a backend server. |
| **Styling** | Custom CSS (`src/index.css`) | Full control over Daisy Lane's palette, Playfair Display / DM Sans typography, animations, and responsive breakpoints (`360px` mobile to `1440px+` desktop). |
| **Icons** | `lucide-react` | Lightweight, crisp vector icons with consistent stroke weight. |
| **Linting** | `oxlint` | Fast static checks configured in `.oxlintrc.json`. |

---

## Setup Steps

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm run dev
```
Open the local URL printed in your terminal (typically `http://localhost:5173`).

### 3. Build for production
```bash
npm run build
```

### 4. Preview the production build
```bash
npm run preview
```

### 5. Run linter
```bash
npm run lint
```

---

## Project Structure

```text
src/
├── assets/                 # Local festive lookbook images & static assets
├── components/
│   ├── BagToast.jsx        # Global toast popup for bag & validation feedback
│   ├── OrderTimeline.jsx   # Order tracking stages on Success & Account pages
│   └── ProductCard.jsx     # Product card with size selector & wishlist toggle
├── context/
│   └── ShopContext.jsx     # Bag, coupon, orders, wishlist, profile & toast state
├── data/
│   ├── coupons.js          # Mock flat, percentage & scoped coupons
│   └── products.js         # Mock product catalogue (18 items)
├── pages/
│   ├── Account.jsx         # Orders, cancel order, wishlist & profile prototype
│   ├── Bag.jsx             # Cart items, size switcher, manual coupon & totals
│   ├── Checkout.jsx        # Address & mocked payment methods with retry flow
│   ├── Coupons.jsx         # Filterable coupon offers & manual code entry
│   ├── Products.jsx        # Storefront, flash sale banner, filters & grid
│   └── Success.jsx         # Confirmation, timeline & receipt download/share
├── utils/
│   └── calculations.js     # Price formatting, coupon validation & bag totals
├── App.jsx                 # Route definitions & global BagToast
├── main.jsx                # App entry point wrapped in ShopProvider
└── index.css               # Global theme, layout & responsive styles
```

---

## Quick Demo Tips

- **Sample coupon codes:** `XMAS25` (25% off Christmas Festive Edit, min ₹1,999), `NEWDROP15` (15% off New Arrivals, min ₹999), `DAISY10` (10% off all orders, min ₹999).
- **Test payment failure & retry:** Select **UPI** at checkout and enter `fail@upi` (or enter CVV `000` for **Card**).
- **Reset local state:** Open **Account → Profile & Address → Reset demo** to clear saved orders, wishlist, bag, coupon, and profile data.

