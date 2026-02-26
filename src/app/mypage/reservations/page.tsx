'use client';

import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Calendar, Clock, Check, X } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/store';
import { mockShops, mockMenus, mockStylists } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

export default function ReservationsPage() {
  const { reservations } = useStore();

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-amber-50 text-amber-600',
      confirmed: 'bg-blue-50 text-blue-600',
      completed: 'bg-green-50 text-green-600',
      cancelled: 'bg-gray-50 text-gray-600',
    };
    const labels: Record<string, string> = {
      pending: '대기중',
      confirmed: '확정',
      completed: '완료',
      cancelled: '취소',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <>
      <Header />
      <main className="pb-20">
        <div className="p-4">
          <p className="font-bold text-gray-800 mb-3">예약 목록</p>
          <div className="space-y-3">
            {reservations.map((res) => {
              const shop = mockShops.find(s => s.id === res.shopId);
              const menu = mockMenus.find(m => m.id === res.menuId);
              const stylist = mockStylists.find(s => s.id === res.stylistId);
              
              return (
                <div key={res.id} className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-bold text-gray-800">{shop?.name}</p>
                      <p className="text-sm text-gray-500">{stylist?.name} 디자이너</p>
                    </div>
                    {getStatusBadge(res.status)}
                  </div>
                  <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {res.date}
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-4 h-4" />
                      {res.time}
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-gray-500">{menu?.name}</span>
                    <span className="font-bold text-pink-500">{formatPrice(res.totalPrice)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
