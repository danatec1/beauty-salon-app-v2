import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Search, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { mockShops, categories, mockPortfolios } from '@/lib/data';

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-20">
        {/* Banner */}
        <div className="bg-gradient-to-r from-pink-400 to-purple-500 text-white p-5">
          <Link href="/search">
            <div className="bg-white/20 rounded-xl px-4 py-3 flex items-center gap-3">
              <Search className="w-4 h-4 opacity-70" />
              <span className="text-sm opacity-90">미용실, 스타일리스트 검색</span>
            </div>
          </Link>
        </div>

        {/* Coupon Banner */}
        <Link href="/mypage/points" className="mx-4 -mt-4 block">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-5 text-white">
            <p className="font-bold text-lg">첫 예약 특별 쿠폰</p>
            <p className="text-sm opacity-90 mt-1">3만원 이상 예약 시 5,000원 할인!</p>
            <button className="mt-3 bg-white text-orange-500 px-4 py-2 rounded-lg text-sm font-bold">받기</button>
          </div>
        </Link>

        {/* Category */}
        <div className="px-4 py-4">
          <p className="font-bold text-gray-800 mb-3">카테고리</p>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
            {categories.map((cat) => (
              <Link key={cat.name} href={`/search?category=${cat.name}`} className="flex flex-col items-center min-w-[70px]">
                <div className={`w-14 h-14 ${cat.color} rounded-2xl flex items-center justify-center text-2xl mb-2`}>
                  {cat.emoji}
                </div>
                <span className="text-xs text-gray-600">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Popular Shops */}
        <div className="px-4 py-2">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-gray-800">인기 매장</p>
            <Link href="/search" className="text-sm text-pink-500 flex items-center gap-1">
              더보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {mockShops.slice(0, 3).map((shop) => (
              <Link key={shop.id} href={`/shop/${shop.id}`} className="block">
                <div className="bg-white rounded-2xl p-3 shadow-sm flex gap-3 border border-gray-100">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-200 to-purple-200 rounded-xl flex items-center justify-center text-3xl">
                    💇
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-800">{shop.name}</p>
                    <p className="text-xs text-gray-500">{shop.district} • <span className="flex items-center gap-0.5"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{shop.rating}</span> ({shop.reviewCount})</p>
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {shop.category.slice(0, 2).map((c) => (
                        <span key={c} className="bg-pink-50 text-pink-600 text-xs px-2 py-1 rounded-full">{c}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Portfolio */}
        <div className="px-4 py-2 pb-6">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-gray-800">이번주 트렌드</p>
            <Link href="/search" className="text-sm text-pink-500 flex items-center gap-1">
              더보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {mockPortfolios.slice(0, 6).map((p, i) => (
              <div key={p.id} className="aspect-square bg-gradient-to-br from-pink-{200} to-purple-300 rounded-xl relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${['from-pink-200 to-purple-300', 'from-amber-200 to-orange-300', 'from-blue-200 to-cyan-300', 'from-green-200 to-teal-300', 'from-rose-200 to-pink-300', 'from-violet-200 to-purple-300'][i]}`}></div>
                <span className="absolute bottom-1 right-1 text-xs text-white drop-shadow">♥ {p.likes}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
