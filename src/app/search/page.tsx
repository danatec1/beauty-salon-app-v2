import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Search as SearchIcon, Star, MapPin } from 'lucide-react';
import Link from 'next/link';
import { mockShops, categories } from '@/lib/data';

export default function SearchPage() {
  return (
    <>
      <Header />
      <main className="pb-20">
        {/* Search Bar */}
        <div className="p-4">
          <div className="bg-gray-100 rounded-xl px-4 py-3 flex items-center gap-3">
            <SearchIcon className="w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="미용실, 스타일리스트 검색" 
              className="bg-transparent flex-1 outline-none text-gray-800 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 pb-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button key={cat.name} className={`${cat.color} px-4 py-2 rounded-full text-sm text-gray-700`}>
                {cat.emoji} {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Shop List */}
        <div className="px-4">
          <p className="font-bold text-gray-800 mb-3">전체 매장</p>
          <div className="space-y-3">
            {mockShops.map((shop) => (
              <Link key={shop.id} href={`/shop/${shop.id}`} className="block">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex gap-3">
                    <div className="w-24 h-24 bg-gradient-to-br from-pink-200 to-purple-200 rounded-xl flex items-center justify-center text-4xl shrink-0">
                      💇
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-800 truncate">{shop.name}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" /> {shop.district}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-medium">{shop.rating}</span>
                        <span className="text-xs text-gray-400">({shop.reviewCount})</span>
                      </div>
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {shop.category.map((c) => (
                          <span key={c} className="bg-pink-50 text-pink-600 text-xs px-2 py-0.5 rounded-full">{c}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
