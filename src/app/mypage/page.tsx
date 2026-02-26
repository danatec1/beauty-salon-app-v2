'use client';

import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { User, ChevronRight, Star, Calendar, Heart, Settings } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/store';

export default function Mypage() {
  const { user } = useStore();

  return (
    <>
      <Header />
      <main className="pb-20">
        {/* Profile */}
        <div className="bg-gradient-to-r from-pink-400 to-purple-500 text-white p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">👤</div>
            <div>
              <p className="font-bold text-lg">{user?.name}</p>
              <p className="text-sm opacity-80">{user?.email}</p>
            </div>
          </div>
          <div className="mt-4 flex gap-4">
            <Link href="/mypage/points" className="bg-white/20 px-4 py-2 rounded-lg flex items-center gap-2">
              <Star className="w-4 h-4" />
              <span className="font-bold">{user?.points?.toLocaleString()}P</span>
            </Link>
            <Link href="/mypage/points" className="bg-white/20 px-4 py-2 rounded-lg flex items-center gap-2">
              <span>🎟️</span>
              <span className="font-bold">{user?.coupons.filter(c => !c.used).length}장</span>
            </Link>
          </div>
        </div>

        {/* Menu */}
        <div className="p-4 space-y-2">
          <Link href="/mypage/reservations" className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-pink-500" />
              <span className="font-medium">예약 목록</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </Link>
          <Link href="/mypage/points" className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-pink-500" />
              <span className="font-medium">포인트/쿠폰</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </Link>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-pink-500" />
              <span className="font-medium">찜한 매장</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-pink-500" />
              <span className="font-medium">설정</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Owner Mode Toggle */}
        <div className="px-4 pb-4">
          <Link href="/dashboard" className="bg-purple-50 rounded-xl p-4 flex items-center justify-between border border-purple-100">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏪</span>
              <div>
                <p className="font-bold text-purple-700">사장님モード로 전환</p>
                <p className="text-xs text-purple-500">매장 관리하기</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-purple-400" />
          </Link>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
