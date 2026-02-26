import { create } from 'zustand';
import type { User, Shop, Reservation, Coupon } from '@/types';

interface AppState {
  user: User | null;
  isOwner: boolean;
  currentShop: Shop | null;
  reservations: Reservation[];
  setUser: (user: User | null) => void;
  setIsOwner: (isOwner: boolean) => void;
  setCurrentShop: (shop: Shop | null) => void;
  addReservation: (reservation: Reservation) => void;
  useCoupon: (couponId: string) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: {
    id: '1',
    email: 'user@example.com',
    name: '김미미',
    phone: '010-1234-5678',
    role: 'customer',
    points: 3500,
    coupons: [
      { id: '1', name: '첫 방문 쿠폰', discount: 5000, minPrice: 30000, validUntil: '2026-03-31', used: false },
      { id: '2', name: '회원 추가 할인', discount: 3000, minPrice: 50000, validUntil: '2026-04-15', used: false },
    ],
  },
  isOwner: false,
  currentShop: null,
  reservations: [
    { id: '1', shopId: '1', stylistId: '1', menuId: '1', userId: '1', date: '2026-02-27', time: '14:00', status: 'confirmed', totalPrice: 40000 },
    { id: '2', shopId: '1', stylistId: '2', menuId: '3', userId: '1', date: '2026-03-05', time: '10:00', status: 'pending', totalPrice: 80000 },
  ],
  setUser: (user) => set({ user }),
  setIsOwner: (isOwner) => set({ isOwner }),
  setCurrentShop: (shop) => set({ currentShop: shop }),
  addReservation: (reservation) => set((state) => ({ 
    reservations: [...state.reservations, reservation] 
  })),
  useCoupon: (couponId) => set((state) => ({
    user: state.user ? {
      ...state.user,
      coupons: state.user.coupons.map(c => 
        c.id === couponId ? { ...c, used: true } : c
      )
    } : null
  })),
  logout: () => set({ user: null, isOwner: false }),
}));
