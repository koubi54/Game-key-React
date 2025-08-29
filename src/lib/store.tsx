import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  bio?: string;
  isSeller: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  platform: string;
  region: string;
  sellerId: string;
  sellerName: string;
  stock: number;
  images: string[];
  category: string;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Purchase {
  id: string;
  productId: string;
  productTitle: string;
  key: string;
  price: number;
  currency: string;
  purchaseDate: string;
  status: 'completed' | 'pending';
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, username: string) => Promise<boolean>;
  logout: () => void;
  
  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'sellerId' | 'sellerName'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  // Purchases
  purchases: Purchase[];
  addPurchase: (items: CartItem[]) => void;
  
  // Reviews
  reviews: Review[];
  addReview: (productId: string, rating: number, comment: string) => void;
}

// Mock data
const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Cyberpunk 2077',
    description: 'Open-world action-adventure RPG set in the dystopian Night City.',
    price: 29.99,
    currency: 'USD',
    platform: 'Steam',
    region: 'Global',
    sellerId: 'seller1',
    sellerName: 'GameKeys Pro',
    stock: 50,
    images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400'],
    category: 'RPG',
    rating: 4.2,
    reviewCount: 128,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Elden Ring',
    description: 'Epic fantasy action RPG from FromSoftware.',
    price: 39.99,
    currency: 'USD',
    platform: 'Steam',
    region: 'Global',
    sellerId: 'seller2',
    sellerName: 'Digital Games Hub',
    stock: 25,
    images: ['https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400'],
    category: 'Action RPG',
    rating: 4.8,
    reviewCount: 256,
    createdAt: '2024-01-10T14:30:00Z'
  },
  {
    id: '3',
    title: 'Red Dead Redemption 2',
    description: 'Epic tale of life in America at the dawn of the modern age.',
    price: 24.99,
    currency: 'USD',
    platform: 'Steam',
    region: 'Global',
    sellerId: 'seller1',
    sellerName: 'GameKeys Pro',
    stock: 75,
    images: ['https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400'],
    category: 'Action',
    rating: 4.6,
    reviewCount: 189,
    createdAt: '2024-01-08T09:15:00Z'
  }
];

const mockUsers = [
  { email: 'demo@example.com', password: 'demo123', username: 'DemoUser', isSeller: false },
  { email: 'seller@example.com', password: 'seller123', username: 'GameSeller', isSeller: true }
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth state
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        const mockUser = mockUsers.find(u => u.email === email && u.password === password);
        if (mockUser) {
          const user: User = {
            id: Math.random().toString(36).substr(2, 9),
            email: mockUser.email,
            username: mockUser.username,
            isSeller: mockUser.isSeller,
            createdAt: new Date().toISOString()
          };
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },
      
      register: async (email: string, password: string, username: string) => {
        // Mock registration - always succeeds
        const user: User = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          username,
          isSeller: false,
          createdAt: new Date().toISOString()
        };
        set({ user, isAuthenticated: true });
        return true;
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false, cart: [] });
      },
      
      // Products
      products: mockProducts,
      
      addProduct: (productData) => {
        const { user } = get();
        if (!user?.isSeller) return;
        
        const product: Product = {
          ...productData,
          id: Math.random().toString(36).substr(2, 9),
          sellerId: user.id,
          sellerName: user.username,
          createdAt: new Date().toISOString(),
          rating: 0,
          reviewCount: 0
        };
        
        set(state => ({
          products: [...state.products, product]
        }));
      },
      
      updateProduct: (id, updates) => {
        set(state => ({
          products: state.products.map(p => 
            p.id === id ? { ...p, ...updates } : p
          )
        }));
      },
      
      // Cart
      cart: [],
      
      addToCart: (product) => {
        set(state => {
          const existingItem = state.cart.find(item => item.product.id === product.id);
          if (existingItem) {
            return {
              cart: state.cart.map(item =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              )
            };
          }
          return {
            cart: [...state.cart, { product, quantity: 1 }]
          };
        });
      },
      
      removeFromCart: (productId) => {
        set(state => ({
          cart: state.cart.filter(item => item.product.id !== productId)
        }));
      },
      
      clearCart: () => {
        set({ cart: [] });
      },
      
      // Purchases
      purchases: [],
      
      addPurchase: (items) => {
        const newPurchases: Purchase[] = items.map(item => ({
          id: Math.random().toString(36).substr(2, 9),
          productId: item.product.id,
          productTitle: item.product.title,
          key: `XXXX-XXXX-${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
          price: item.product.price * item.quantity,
          currency: item.product.currency,
          purchaseDate: new Date().toISOString(),
          status: 'completed'
        }));
        
        set(state => ({
          purchases: [...state.purchases, ...newPurchases]
        }));
      },
      
      // Reviews
      reviews: [],
      
      addReview: (productId, rating, comment) => {
        const { user } = get();
        if (!user) return;
        
        const review: Review = {
          id: Math.random().toString(36).substr(2, 9),
          productId,
          userId: user.id,
          username: user.username,
          rating,
          comment,
          createdAt: new Date().toISOString()
        };
        
        set(state => ({
          reviews: [...state.reviews, review]
        }));
        
        // Update product rating
        const { products, reviews } = get();
        const productReviews = [...reviews, review].filter(r => r.productId === productId);
        const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
        
        set(state => ({
          products: state.products.map(p =>
            p.id === productId
              ? { ...p, rating: Math.round(avgRating * 10) / 10, reviewCount: productReviews.length }
              : p
          )
        }));
      }
    }),
    {
      name: 'marketplace-store'
    }
  )
);