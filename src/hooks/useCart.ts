import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: String;
  nameMN: string;
  nameEN: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: String) => void;
  decreaseQuantity: (id: String) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        set((state) => {
          const existing = state.items.find(i => i.id === item.id);
          if (existing) {
            return { items: state.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i) };
          }
          return { items: [...state.items, { ...item, quantity: 1 }] };
        });
      },
      removeItem: (id) => {
        set((state) => ({ items: state.items.filter(i => i.id !== id) }));
      },
      decreaseQuantity: (id) => {
        set((state) => ({
          items: state.items.map(i => {
            if (i.id === id && i.quantity > 1) return { ...i, quantity: i.quantity - 1 };
            return i;
          }).filter(i => i.quantity > 0)
        }));
      },
      clearCart: () => set({ items: [] }),
      getCartTotal: () => get().items.reduce((total, item) => total + (item.price * item.quantity), 0),
    }),
    { name: 'littlelemon-cart' }
  )
);
