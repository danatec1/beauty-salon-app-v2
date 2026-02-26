import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Star, Heart, Share, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';
import { mockShops, mockStylists, mockMenus, mockReviews, mockPortfolios } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

export default function ShopPage({ params }: { params: { id: string } }) {
  const shop = mockShops.find(s => s.id === params.id) || mockShops[0];
  const stylists = mockStylists.filter(s => s.shopId === shop.id);
  const menus = mockMenus.filter(m => m.shopId === shop.id);
  const reviews = mockReviews.filter(r => r.shopId === shop.id);
  const portfolios = mockPortfolios.filter(p => p.shopId === shop.id);

  return (
    <>
      <Header />
      <main className="pb-20">
        {/* Hero Image */}
        <div className="h-56 bg-gradient-to-br from-pink-300 to-purple-400 flex items-center justify-center text-7xl">
          💇
        </div>

        {/* Shop Info */}
        <div className="px-4 -mt-6 relative">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="font-bold text-xl text-gray-800">{shop.name}</h1>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-4 h-4" /> {shop.address}
                </p>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                  <Clock className="w-4 h-4" /> {shop.openTime} - {shop.closeTime}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-pink-50 px-3 py-1.5 rounded-lg">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-pink-600">{shop.rating}</span>
                <span className="text-gray-400 text-sm">({shop.reviewCount})</span>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <Link href={`/book?shopId=${shop.id}`} className="flex-1 bg-pink-500 text-white py-3 rounded-xl font-bold text-center">
                예약하기
              </Link>
              <button className="px-4 py-3 border border-gray-200 rounded-xl text-gray-600">❤️</button>
              <button className="px-4 py-3 border border-gray-200 rounded-xl text-gray-600">📤</button>
            </div>
          </div>
        </div>

        {/* Stylists */}
        <div className="px-4 py-4">
          <p className="font-bold text-gray-800 mb-3">스타일리스트</p>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
            {stylists.map((stylist) => (
              <div key={stylist.id} className="flex flex-col items-center min-w-[80px]">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full mb-2 flex items-center justify-center text-3xl">👤</div>
                <span className="text-sm font-medium">{stylist.name}</span>
                <span className="text-xs text-pink-500">{stylist.experience}년</span>
              </div>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div className="px-4 py-2">
          <p className="font-bold text-gray-800 mb-3">시술 메뉴</p>
          <div className="space-y-2">
            {menus.map((menu) => (
              <div key={menu.id} className="bg-white border border-gray-100 rounded-xl p-4 flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-800">{menu.name}</p>
                  <p className="text-xs text-gray-500">{menu.duration}분</p>
                </div>
                <span className="font-bold text-pink-500">{formatPrice(menu.price)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio */}
        <div className="px-4 py-2">
          <p className="font-bold text-gray-800 mb-3">포트폴리오</p>
          <div className="grid grid-cols-3 gap-2">
            {portfolios.map((p, i) => (
              <div key={p.id} className="aspect-square rounded-xl overflow-hidden">
                <div className={`w-full h-full bg-gradient-to-br ${['from-pink-200 to-purple-300', 'from-amber-200 to-orange-300', 'from-blue-200 to-cyan-300', 'from-green-200 to-teal-300', 'from-rose-200 to-pink-300', 'from-violet-200 to-purple-300', 'from-cyan-200 to-blue-300', 'from-orange-200 to-rose-300', 'from-indigo-200 to-violet-300'][i % 9]}`}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="px-4 py-2 pb-6">
          <p className="font-bold text-gray-800 mb-3">리뷰 ({reviews.length})</p>
          <div className="space-y-3">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 bg-pink-200 rounded-full flex items-center justify-center">👤</div>
                  <div>
                    <p className="text-sm font-medium">{review.userName}</p>
                    <div className="flex text-amber-400 text-xs">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <span className="ml-auto text-xs text-gray-400">{review.createdAt}</span>
                </div>
                <p className="text-sm text-gray-600">{review.content}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
