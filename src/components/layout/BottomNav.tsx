'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Calendar, CreditCard, User, LayoutDashboard, Scissors, DollarSign, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';

const customerTabs = [
  { href: '/', icon: Home, label: '홈' },
  { href: '/search', icon: Search, label: '검색' },
  { href: '/mypage/reservations', icon: Calendar, label: '예약' },
  { href: '/mypage/points', icon: CreditCard, label: '멤버십' },
  { href: '/mypage', icon: User, label: '마이' },
];

const ownerTabs = [
  { href: '/dashboard', icon: LayoutDashboard, label: '대시보드' },
  { href: '/dashboard/reservations', icon: Calendar, label: '예약' },
  { href: '/dashboard/schedule', icon: Scissors, label: '스케줄' },
  { href: '/dashboard/analytics', icon: DollarSign, label: '매출' },
  { href: '/dashboard/settings', icon: Settings, label: '설정' },
];

export function BottomNav() {
  const pathname = usePathname();
  const { isOwner } = useStore();
  const tabs = isOwner ? ownerTabs : customerTabs;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || pathname?.startsWith(tab.href + '/');
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors',
                isActive ? 'text-pink-500' : 'text-gray-400'
              )}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-xs">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
