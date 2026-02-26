'use client';

import { Bell, MapPin, Menu } from 'lucide-react';
import { useStore } from '@/store';

export function Header() {
  const { user } = useStore();
  
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-50 rounded-lg">
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              현재 위치
            </p>
            <p className="font-semibold text-gray-800">{user?.name ? '서울 강남구' : '위치 설정'}</p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-50 rounded-lg relative">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
