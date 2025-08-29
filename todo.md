# Digital Marketplace MVP - Development Plan

## Core Features to Implement (MVP)
1. **User Authentication** - Basic login/register with email
2. **Product Listings** - Browse and view digital products
3. **Shopping Cart** - Add/remove items, view cart
4. **Basic Checkout** - Simple payment form (demo mode)
5. **User Dashboard** - View purchases and seller products
6. **Product Management** - Sellers can add/edit products
7. **Basic Reviews** - Simple rating system

## Files to Create/Modify

### 1. Core Pages (4 files)
- `src/pages/Index.tsx` - Homepage with product listings
- `src/pages/Login.tsx` - Authentication page
- `src/pages/Dashboard.tsx` - User dashboard
- `src/pages/ProductDetail.tsx` - Individual product view

### 2. Components (3 files)
- `src/components/ProductCard.tsx` - Product display component
- `src/components/ShoppingCart.tsx` - Cart sidebar component
- `src/components/Navbar.tsx` - Navigation with auth state

### 3. Core Logic (1 file)
- `src/lib/store.tsx` - Simple state management for auth, cart, products

## Implementation Strategy
- Use localStorage for demo data persistence
- Mock authentication (no real OAuth for MVP)
- Simulate payment processing
- Focus on UI/UX and core user flows
- Responsive design with Tailwind CSS

## Key User Flows
1. Browse products → Add to cart → Checkout → View in dashboard
2. Register/Login → List product → Manage inventory
3. Leave reviews → View seller ratings

## Limitations (MVP Scope)
- No real payment integration
- No email delivery system
- No advanced security features
- No bulk upload (manual product entry only)
- Basic review system only