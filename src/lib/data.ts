import type { Shop, Stylist, MenuItem, Review, Portfolio } from '@/types';

export const mockShops: Shop[] = [
  { id: '1', name: '미온헤어 강남점', address: '서울 강남구 강남대로 123', district: '강남구 역삼동', rating: 4.8, reviewCount: 256, image: '/shop1.jpg', category: ['커트', '염색', '펌'], priceRange: '₩25,000~₩120,000', openTime: '10:00', closeTime: '21:00' },
  { id: '2', name: '아르체 미용실', address: '서울 서초구 방배로 45', district: '서초구 방배동', rating: 4.9, reviewCount: 189, image: '/shop2.jpg', category: ['염색', '펌', '클리닉'], priceRange: '₩30,000~₩150,000', openTime: '11:00', closeTime: '20:00' },
  { id: '3', name: '몽크레커 강남', address: '서울 강남구 선릉로 67', district: '강남구 삼성동', rating: 4.7, reviewCount: 342, image: '/shop3.jpg', category: ['커트', '펌'], priceRange: '₩20,000~₩80,000', openTime: '09:00', closeTime: '22:00' },
  { id: '4', name: '디자이너 김', address: '서울 마포구 와우산로 89', district: '마포구 서교동', rating: 4.6, reviewCount: 128, image: '/shop4.jpg', category: ['커트', '염색'], priceRange: '₩25,000~₩100,000', openTime: '10:00', closeTime: '19:00' },
  { id: '5', name: '보라发型', address: '서울 영등포구 여의대로 100', district: '영등포구 여의도동', rating: 4.8, reviewCount: 201, image: '/shop5.jpg', category: ['염색', '펌', '클리닉'], priceRange: '₩35,000~₩130,000', openTime: '10:30', closeTime: '20:30' },
];

export const mockStylists: Stylist[] = [
  { id: '1', shopId: '1', name: '김대표', experience: 10, specialty: '커트', image: '/stylist1.jpg', rating: 4.9 },
  { id: '2', shopId: '1', name: '이디자', experience: 5, specialty: '염색', image: '/stylist2.jpg', rating: 4.8 },
  { id: '3', shopId: '1', name: '정디자', experience: 3, specialty: '펌', image: '/stylist3.jpg', rating: 4.7 },
  { id: '4', shopId: '2', name: '최원장', experience: 12, specialty: '전체', image: '/stylist4.jpg', rating: 5.0 },
];

export const mockMenus: MenuItem[] = [
  { id: '1', shopId: '1', name: '커트', price: 25000, duration: 30, category: '커트' },
  { id: '2', shopId: '1', name: '드라이', price: 15000, duration: 20, category: '드라이' },
  { id: '3', shopId: '1', name: '염색', price: 80000, duration: 90, category: '염색' },
  { id: '4', shopId: '1', name: '펌', price: 90000, duration: 120, category: '펌' },
  { id: '5', shopId: '1', name: '클리닉', price: 50000, duration: 60, category: '클리닉' },
  { id: '6', shopId: '1', name: '펙시컬', price: 35000, duration: 45, category: '펙시컬' },
];

export const mockReviews: Review[] = [
  { id: '1', shopId: '1', userId: '1', userName: '김*미', rating: 5, content: '정말 만족스러워요! 다음에도 방문할게요', createdAt: '2026-02-20' },
  { id: '2', shopId: '1', userId: '2', userName: '이*연', rating: 5, content: '디자이너분이 친절하고 센스있어요!', createdAt: '2026-02-18' },
  { id: '3', shopId: '1', userId: '3', userName: '박*숙', rating: 4, content: '결과물 좋아요 다만 대기시간이 좀 있었어요', createdAt: '2026-02-15' },
];

export const mockPortfolios: Portfolio[] = [
  { id: '1', shopId: '1', image: '/portfolio1.jpg', description: '아이보리 브라운', likes: 128 },
  { id: '2', shopId: '1', image: '/portfolio2.jpg', description: '블랙핑크 댄디', likes: 95 },
  { id: '3', shopId: '1', image: '/portfolio3.jpg', description: '웜 브라운 펌', likes: 76 },
  { id: '4', shopId: '1', image: '/portfolio4.jpg', description: '레드 비비 PON', likes: 64 },
  { id: '5', shopId: '1', image: '/portfolio5.jpg', description: '그레이 브라운', likes: 52 },
  { id: '6', shopId: '1', image: '/portfolio6.jpg', description: '天然短髮', likes: 48 },
];

export const categories = [
  { name: '커트', emoji: '💇', color: 'bg-pink-100' },
  { name: '염색', emoji: '🎨', color: 'bg-purple-100' },
  { name: '펌', emoji: '🌀', color: 'bg-blue-100' },
  { name: '클리닉', emoji: '✨', color: 'bg-green-100' },
];
