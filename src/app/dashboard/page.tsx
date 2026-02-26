'use client';

import { useEffect } from 'react';
import { BottomNav } from '@/components/layout/BottomNav';
import { Calendar, Users, BarChart3, Settings, TrendingUp, DollarSign, Clock } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/store';

export default function Dashboard() {
  const { setIsOwner, user } = useStore();

  useEffect(() => {
    setIsOwner(true);
  }, [setIsOwner]);

  const todayReservations = [
    { time: '14:00', customer: '김*미', menu: '커트 + 드라이', price: 40000, status: 'confirmed' },
    { time: '15:30', customer: '이*연', menu: '염색', price: 80000, status: 'in_progress' },
    { time: '17:00', customer: '박*숙', menu: '펌', price: 90000, status: 'waiting' },
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      confirmed: 'bg-purple-50 text-purple-600',
      in_progress: 'bg-amber-50 text-amber-600',
      waiting: 'bg-gray-100 text-gray-600',
    };
    const labels: Record<string, string> = {
      confirmed: '예약',
      in_progress: '진행중',
      waiting: '대기',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <>
      <main className="pb-20 bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-5 pt-8">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm opacity-80">사장님</p>
              <p className="font-bold text-lg">미온헤어 강남점</p>
            </div>
            <Link href="/mypage" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">⚙️</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="p-4 -mt-8">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-gray-500">오늘 예약</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">12</p>
              <p className="text-xs text-green-500 flex items-center gap-0.5 mt-1">
                <TrendingUp className="w-3 h-3" /> ↑ 3昨日比
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-gray-500">이번달 매출</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">₩320만</p>
              <p className="text-xs text-green-500 flex items-center gap-0.5 mt-1">
                <TrendingUp className="w-3 h-3" /> ↑ 15%
              </p>
            </div>
          </div>
        </div>

        {/* Quick Menu */}
        <div className="px-4 mb-4">
          <p className="font-bold text-gray-800 mb-3">빠른 메뉴</p>
          <div className="grid grid-cols-4 gap-2">
            <Link href="/dashboard/reservations" className="bg-white rounded-xl p-3 flex flex-col items-center shadow-sm">
              <span className="text-2xl mb-1">📅</span>
              <span className="text-xs text-gray-600">예약</span>
            </Link>
            <Link href="/dashboard/schedule" className="bg-white rounded-xl p-3 flex flex-col items-center shadow-sm">
              <span className="text-2xl mb-1">✂️</span>
              <span className="text-xs text-gray-600">스케줄</span>
            </Link>
            <Link href="/dashboard/customers" className="bg-white rounded-xl p-3 flex flex-col items-center shadow-sm">
              <span className="text-2xl mb-1">👥</span>
              <span className="text-xs text-gray-600">고객</span>
            </Link>
            <Link href="/dashboard/analytics" className="bg-white rounded-xl p-3 flex flex-col items-center shadow-sm">
              <span className="text-2xl mb-1">📊</span>
              <span className="text-xs text-gray-600">분석</span>
            </Link>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="px-4 mb-4">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-gray-800">오늘 일정</p>
            <Link href="/dashboard/reservations" className="text-sm text-purple-500">전체보기 →</Link>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            {todayReservations.map((res, i) => (
              <div key={i} className={`flex gap-3 ${i < todayReservations.length - 1 ? 'border-b border-gray-100 pb-3 mb-3' : ''}`}>
                <div className="text-center min-w-[50px]">
                  <p className="text-lg font-bold text-purple-600">{res.time}</p>
                </div>
                <div className="flex-1">
                  <p className="font-medium">{res.customer}님</p>
                  <p className="text-xs text-gray-500">{res.menu} • ₩{res.price.toLocaleString()}</p>
                </div>
                {getStatusBadge(res.status)}
              </div>
            ))}
          </div>
        </div>

        {/* Coupon */}
        <div className="px-4 mb-4">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-gray-800">쿠폰/프로모션</p>
            <Link href="/dashboard/coupons" className="text-sm text-purple-500">관리 →</Link>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl p-4 text-white">
            <p className="font-bold">신규 고객 쿠폰</p>
            <p className="text-sm opacity-90 mt-1">5,000원 할인 (₩30,000 이상)</p>
            <div className="flex justify-between items-center mt-3">
              <span className="text-xs opacity-80">사용: 23/50</span>
              <span className="bg-white text-purple-600 px-3 py-1 rounded-lg text-xs font-bold">발급중</span>
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
