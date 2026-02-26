export interface Shop {
  id: string;
  name: string;
  address: string;
  district: string;
  rating: number;
  reviewCount: number;
  image: string;
  category: string[];
  priceRange: string;
  openTime: string;
  closeTime: string;
}

export interface Stylist {
  id: string;
  shopId: string;
  name: string;
  experience: number;
  specialty: string;
  image: string;
  rating: number;
}

export interface MenuItem {
  id: string;
  shopId: string;
  name: string;
  price: number;
  duration: number;
  category: string;
}

export interface Review {
  id: string;
  shopId: string;
  userId: string;
  userName: string;
  rating: number;
  content: string;
  createdAt: string;
}

export interface Reservation {
  id: string;
  shopId: string;
  stylistId: string;
  menuId: string;
  userId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'customer' | 'owner';
  shopId?: string;
  points: number;
  coupons: Coupon[];
}

export interface Coupon {
  id: string;
  name: string;
  discount: number;
  minPrice: number;
  validUntil: string;
  used: boolean;
}

export interface Portfolio {
  id: string;
  shopId: string;
  stylistId?: string;
  image: string;
  description: string;
  likes: number;
}
