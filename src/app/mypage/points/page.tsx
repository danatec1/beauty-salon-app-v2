'use client';

import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Gift, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/store';
import { formatPrice } from '@/lib/utils';

export default function PointsPage() {
  const { user } = useStore();
  const availableCoupons = user?.coupons.filter(c => !c.used) || [];

  return (
    <>
      <Header />
      <main className="pb-20">
        {/* Points Banner */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white p-6">
          <p className="text-sm opacity-80">사용 가능 포인트</p>
          <p className="text-4xl font-bold mt-1">{user?.points?.toLocaleString()}P</p>
          <p className="text-sm opacity-80 mt-2">₩{user?.points?.toLocaleString()}相当的</p>
        </div>

        {/* Points History */}
        <div className="p-4">
          <p className="font-bold text-gray-800 mb-3">포인트 적립/사용 내역</p>
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between">
              <div>
                <p className="font-medium">미온헤어 강남점 방문</p>
                <p className="text-xs text-gray-500">2026-02-20</p>
              </div>
              <span className="text-green-500 font-bold">+2,000P</span>
            </div>
            <div className="p-4 border-b border-gray-100 flex justify-between">
              <div>
                <p className="font-medium">포인트 사용</p>
                <p className="text-xs text-gray-500">2026-02-15</p>
              </div>
              <span className="text-red-500 font-bold">-1,000P</span>
            </div>
            <div className="p-4 flex justify-between">
              <div>
                <p className="font-medium">신규 회원 적립</p>
                <p className="text-xs text-gray-500">2026-01-01</p>
              </div>
              <span className="text-green-500 font-bold">+2,500P</span>
            </div>
          </div>
        </div>

        {/* Coupons */}
        <div className="px-4 pb-4">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-gray-800">내 쿠폰</p>
            <Link href="/mypage" className="text-sm text-pink-500 flex items-center gap-1">
              전체보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-2">
            {availableCoupons.map((coupon) => (
              <div key={coupon.id} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center text-2xl">🎟️</div>
                  <div>
                    <p className="font-bold text-gray-800">{coupon.name}</p>
                    <p className="text-xs text-gray-500">{formatPrice(coupon.discount)} 할인 (₩{coupon.minPrice.toLocaleString()} 이상)</p>
                    <p className="text-xs text-gray-400">~ {coupon.validUntil}</p>
                  </div>
                </div>
                <button className="bg-pink-500 text-white px-4 py-2 rounded-lg text-sm font-bold">사용</button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
