'use client';

import { useState, Suspense } from 'react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { ChevronLeft, Clock, Check } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { mockShops, mockStylists, mockMenus } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

function BookContent() {
  const searchParams = useSearchParams();
  const shopId = searchParams.get('shopId') || '1';
  const shop = mockShops.find(s => s.id === shopId) || mockShops[0];
  const stylists = mockStylists.filter(s => s.shopId === shopId);
  const menus = mockMenus.filter(m => m.shopId === shopId);

  const [step, setStep] = useState(1);
  const [selectedStylist, setSelectedStylist] = useState<string | null>(null);
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const times = ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

  const selectedMenuData = menus.find(m => m.id === selectedMenu);
  const selectedStylistData = stylists.find(s => s.id === selectedStylist);

  return (
    <>
      <Header />
      <main className="pb-20">
        {/* Header */}
        <div className="bg-white p-4 flex items-center gap-3 border-b">
          <Link href={`/shop/${shopId}`} className="p-2 hover:bg-gray-50 rounded-lg">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-bold text-lg">예약하기</h1>
        </div>

        {/* Step Indicator */}
        <div className="bg-white px-4 py-3 flex justify-between items-center">
          {['스타일리스트', '메뉴', '날짜/시간', '확인'].map((label, i) => (
            <div key={label} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step > i + 1 ? 'bg-pink-500 text-white' : step === i + 1 ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs mt-1 ${step >= i + 1 ? 'text-pink-500' : 'text-gray-400'}`}>{label}</span>
            </div>
          ))}
        </div>

        {/* Step 1: Stylist */}
        {step === 1 && (
          <div className="p-4">
            <p className="font-bold text-gray-800 mb-3">스타일리스트 선택</p>
            <div className="space-y-2">
              {stylists.map((stylist) => (
                <button
                  key={stylist.id}
                  onClick={() => setSelectedStylist(stylist.id)}
                  className={`w-full bg-white rounded-xl p-4 flex items-center gap-3 border-2 transition-all ${selectedStylist === stylist.id ? 'border-pink-500 bg-pink-50' : 'border-gray-100'}`}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full flex items-center justify-center text-2xl">👤</div>
                  <div className="text-left">
                    <p className="font-bold">{stylist.name}</p>
                    <p className="text-xs text-gray-500">{stylist.experience}년 경력 • {stylist.specialty}</p>
                  </div>
                  {selectedStylist === stylist.id && <Check className="w-5 h-5 text-pink-500 ml-auto" />}
                </button>
              ))}
            </div>
            <button
              onClick={() => selectedStylist && setStep(2)}
              disabled={!selectedStylist}
              className="w-full mt-6 bg-pink-500 text-white py-4 rounded-xl font-bold disabled:bg-gray-300"
            >
              다음
            </button>
          </div>
        )}

        {/* Step 2: Menu */}
        {step === 2 && (
          <div className="p-4">
            <p className="font-bold text-gray-800 mb-3">시술 메뉴 선택</p>
            <div className="space-y-2">
              {menus.map((menu) => (
                <button
                  key={menu.id}
                  onClick={() => setSelectedMenu(menu.id)}
                  className={`w-full bg-white rounded-xl p-4 flex justify-between items-center border-2 transition-all ${selectedMenu === menu.id ? 'border-pink-500 bg-pink-50' : 'border-gray-100'}`}
                >
                  <div className="text-left">
                    <p className="font-bold">{menu.name}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {menu.duration}분</p>
                  </div>
                  <span className="font-bold text-pink-500">{formatPrice(menu.price)}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setStep(1)} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold">이전</button>
              <button onClick={() => selectedMenu && setStep(3)} disabled={!selectedMenu} className="flex-1 bg-pink-500 text-white py-4 rounded-xl font-bold disabled:bg-gray-300">다음</button>
            </div>
          </div>
        )}

        {/* Step 3: Date & Time */}
        {step === 3 && (
          <div className="p-4">
            <p className="font-bold text-gray-800 mb-3">날짜 선택</p>
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
              {dates.map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`min-w-[60px] py-3 rounded-xl text-center border-2 transition-all ${selectedDate === date ? 'border-pink-500 bg-pink-50' : 'border-gray-100 bg-white'}`}
                >
                  <p className="text-xs text-gray-500">{new Date(date).getMonth() + 1}/{new Date(date).getDate()}</p>
                  <p className="font-bold text-sm">{['일', '월', '화', '수', '목', '금', '토'][new Date(date).getDay()]}</p>
                </button>
              ))}
            </div>

            <p className="font-bold text-gray-800 mb-3 mt-4">시간 선택</p>
            <div className="grid grid-cols-3 gap-2">
              {times.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-xl text-center border-2 transition-all ${selectedTime === time ? 'border-pink-500 bg-pink-50' : 'border-gray-100 bg-white'}`}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="flex gap-2 mt-6">
              <button onClick={() => setStep(2)} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold">이전</button>
              <button onClick={() => selectedDate && selectedTime && setStep(4)} disabled={!selectedDate || !selectedTime} className="flex-1 bg-pink-500 text-white py-4 rounded-xl font-bold disabled:bg-gray-300">다음</button>
            </div>
          </div>
        )}

        {/* Step 4: Confirm */}
        {step === 4 && (
          <div className="p-4">
            <p className="font-bold text-gray-800 mb-3">예약 확인</p>
            <div className="bg-white rounded-xl p-4 border border-gray-100 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">매장</span>
                <span className="font-medium">{shop.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">스타일리스트</span>
                <span className="font-medium">{selectedStylistData?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">시술</span>
                <span className="font-medium">{selectedMenuData?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">날짜/시간</span>
                <span className="font-medium">{selectedDate} {selectedTime}</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-bold">총 금액</span>
                <span className="font-bold text-pink-500">{formatPrice(selectedMenuData?.price || 0)}</span>
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <button onClick={() => setStep(3)} className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold">이전</button>
              <button className="flex-1 bg-pink-500 text-white py-4 rounded-xl font-bold">예약 완료</button>
            </div>
          </div>
        )}
      </main>
      <BottomNav />
    </>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="p-4">로딩중...</div>}>
      <BookContent />
    </Suspense>
  );
}
