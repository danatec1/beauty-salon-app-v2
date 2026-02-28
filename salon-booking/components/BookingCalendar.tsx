"use client";

import { useState, useMemo } from "react";
import { Calendar as CalendarIcon, Clock, User, Scissors, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";

export default function BookingCalendar() {
    const [step, setStep] = useState(1);
    const [selectedService, setSelectedService] = useState<any>(null);
    const [selectedStaff, setSelectedStaff] = useState<any>(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    // 캘린더에서 현재 보고 있는 월 (날짜 선택과는 별도)
    const today = new Date();
    const [viewYear, setViewYear] = useState(today.getFullYear());
    const [viewMonth, setViewMonth] = useState(today.getMonth()); // 0-indexed

    const services = [
        { id: "1", name: "커트", price: 20000, duration: 30 },
        { id: "2", name: "펌", price: 80000, duration: 120 },
        { id: "3", name: "염색", price: 60000, duration: 90 },
    ];

    const staff = [
        { id: "1", name: "원장 정식" },
        { id: "2", name: "수석 디자이너 민지" },
    ];

    const times = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const goToPrevMonth = () => {
        if (viewMonth === 0) {
            setViewMonth(11);
            setViewYear(viewYear - 1);
        } else {
            setViewMonth(viewMonth - 1);
        }
    };

    const goToNextMonth = () => {
        if (viewMonth === 11) {
            setViewMonth(0);
            setViewYear(viewYear + 1);
        } else {
            setViewMonth(viewMonth + 1);
        }
    };

    // 캘린더 날짜 배열 생성
    const calendarDays = useMemo(() => {
        const firstDay = new Date(viewYear, viewMonth, 1).getDay();
        const lastDate = new Date(viewYear, viewMonth + 1, 0).getDate();
        const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

        const days: { date: number; dateStr: string; isToday: boolean; isSunday: boolean; isPast: boolean }[] = [];

        for (let d = 1; d <= lastDate; d++) {
            const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            const dayOfWeek = new Date(viewYear, viewMonth, d).getDay();
            const isPast = new Date(dateStr) < new Date(todayStr);
            days.push({
                date: d,
                dateStr,
                isToday: dateStr === todayStr,
                isSunday: dayOfWeek === 0,
                isPast,
            });
        }

        return { firstDay, days };
    }, [viewYear, viewMonth]);

    const monthLabel = new Date(viewYear, viewMonth).toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "long",
    });

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden max-w-2xl mx-auto">
            {/* Progress Bar */}
            <div className="bg-neutral-900 px-8 py-6 flex justify-between items-center">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center">
                        <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= i ? "bg-[#c8a97e] text-white" : "bg-neutral-800 text-neutral-400"
                                }`}
                        >
                            {step > i ? <CheckCircle2 size={18} /> : i}
                        </div>
                        {i < 4 && (
                            <div className={`w-12 h-0.5 mx-2 ${step > i ? "bg-[#c8a97e]" : "bg-neutral-800"}`} />
                        )}
                    </div>
                ))}
            </div>

            <div className="p-8">
                {/* Step 1: 서비스 선택 */}
                {step === 1 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Scissors className="text-[#c8a97e]" /> 서비스 선택
                        </h2>
                        <div className="grid gap-4">
                            {services.map((s) => (
                                <button
                                    key={s.id}
                                    onClick={() => {
                                        setSelectedService(s);
                                        nextStep();
                                    }}
                                    className={`p-4 rounded-xl border-2 text-left transition-all ${selectedService?.id === s.id
                                            ? "border-[#c8a97e] bg-neutral-50"
                                            : "border-neutral-100 hover:border-neutral-200"
                                        }`}
                                >
                                    <div className="font-medium text-lg">{s.name}</div>
                                    <div className="text-neutral-500 text-sm">
                                        {s.duration}분 · {s.price.toLocaleString()}원
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 2: 담당자 선택 */}
                {step === 2 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <User className="text-[#c8a97e]" /> 담당자 선택
                        </h2>
                        <div className="grid gap-4">
                            {staff.map((s) => (
                                <button
                                    key={s.id}
                                    onClick={() => {
                                        setSelectedStaff(s);
                                        nextStep();
                                    }}
                                    className={`p-4 rounded-xl border-2 text-left transition-all ${selectedStaff?.id === s.id
                                            ? "border-[#c8a97e] bg-neutral-50"
                                            : "border-neutral-100 hover:border-neutral-200"
                                        }`}
                                >
                                    <div className="font-medium text-lg">{s.name}</div>
                                </button>
                            ))}
                        </div>
                        <button onClick={prevStep} className="text-neutral-500 hover:text-neutral-900 transition-colors">
                            이전으로
                        </button>
                    </div>
                )}

                {/* Step 3: 날짜 및 시간 선택 */}
                {step === 3 && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <CalendarIcon className="text-[#c8a97e]" /> 날짜 및 시간 선택
                        </h2>

                        {/* 캘린더 */}
                        <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-100">
                            {/* 월 이동 */}
                            <div className="flex justify-between items-center mb-6">
                                <button
                                    onClick={goToPrevMonth}
                                    className="w-9 h-9 flex items-center justify-center hover:bg-white rounded-lg transition-colors border border-transparent hover:border-neutral-200"
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <div className="font-bold text-lg">{monthLabel}</div>
                                <button
                                    onClick={goToNextMonth}
                                    className="w-9 h-9 flex items-center justify-center hover:bg-white rounded-lg transition-colors border border-transparent hover:border-neutral-200"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>

                            {/* 요일 헤더 */}
                            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                                {["일", "월", "화", "수", "목", "금", "토"].map((day, i) => (
                                    <div
                                        key={day}
                                        className={`text-xs font-medium py-1 ${i === 0 ? "text-red-400" : i === 6 ? "text-blue-400" : "text-neutral-400"
                                            }`}
                                    >
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* 날짜 그리드 */}
                            <div className="grid grid-cols-7 gap-1">
                                {/* 빈 칸 */}
                                {Array.from({ length: calendarDays.firstDay }).map((_, i) => (
                                    <div key={`empty-${i}`} className="p-2" />
                                ))}

                                {/* 날짜 버튼 */}
                                {calendarDays.days.map(({ date, dateStr, isToday, isSunday, isPast }) => {
                                    const isSelected = selectedDate === dateStr;
                                    return (
                                        <button
                                            key={date}
                                            disabled={isPast || isSunday}
                                            onClick={() => setSelectedDate(dateStr)}
                                            className={`
                        p-2 rounded-lg text-sm font-medium transition-all
                        ${isSelected ? "bg-[#c8a97e] text-white shadow-lg scale-110 z-10" : ""}
                        ${!isSelected && !isPast && !isSunday ? "hover:bg-white hover:border-neutral-200 border border-transparent" : ""}
                        ${isToday && !isSelected ? "text-[#c8a97e] font-bold bg-white border border-[#c8a97e]" : ""}
                        ${isPast ? "text-neutral-300 cursor-not-allowed" : ""}
                        ${isSunday && !isPast ? "text-red-300 cursor-not-allowed" : ""}
                      `}
                                        >
                                            {date}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* 시간 선택 */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium text-neutral-500 flex items-center gap-2">
                                <Clock size={16} /> 예약 시간
                            </h3>
                            <div className="grid grid-cols-4 gap-2">
                                {times.map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setSelectedTime(t)}
                                        className={`p-3 rounded-lg border text-sm font-medium transition-all ${selectedTime === t
                                                ? "bg-neutral-900 text-white border-neutral-900 shadow-md"
                                                : "bg-white border-neutral-100 hover:border-neutral-200 text-neutral-600"
                                            }`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 네비게이션 */}
                        <div className="flex justify-between items-center pt-6 border-t border-neutral-100">
                            <button onClick={prevStep} className="text-neutral-500 font-medium hover:text-neutral-900 transition-colors">
                                이전으로
                            </button>
                            <button
                                disabled={!selectedDate || !selectedTime}
                                onClick={nextStep}
                                className="px-10 py-3 bg-[#c8a97e] text-white rounded-xl font-bold shadow-lg hover:bg-[#b0946b] transition-all disabled:opacity-50 disabled:shadow-none"
                            >
                                다음 단계
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 4: 예약 확인 */}
                {step === 4 && (
                    <div className="space-y-6 text-center py-4">
                        <CheckCircle2 size={64} className="mx-auto text-[#c8a97e]" />
                        <div>
                            <h2 className="text-2xl font-bold">예약 정보를 확인하세요</h2>
                            <p className="text-neutral-500 mt-1">입력하신 정보가 맞는지 확인해 주세요.</p>
                        </div>

                        <div className="bg-neutral-50 rounded-2xl p-6 text-left space-y-3">
                            <div className="flex justify-between border-b border-neutral-200 pb-2">
                                <span className="text-neutral-500">서비스</span>
                                <span className="font-medium">{selectedService?.name}</span>
                            </div>
                            <div className="flex justify-between border-b border-neutral-200 pb-2">
                                <span className="text-neutral-500">담당자</span>
                                <span className="font-medium">{selectedStaff?.name}</span>
                            </div>
                            <div className="flex justify-between border-b border-neutral-200 pb-2">
                                <span className="text-neutral-500">일시</span>
                                <span className="font-medium">{selectedDate} {selectedTime}</span>
                            </div>
                            <div className="flex justify-between pt-2">
                                <span className="text-neutral-500">결제 금액</span>
                                <span className="font-bold text-lg text-neutral-900">
                                    {selectedService?.price.toLocaleString()}원
                                </span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={prevStep} className="flex-1 py-4 border-2 border-neutral-200 rounded-xl font-medium hover:bg-neutral-50">
                                수정
                            </button>
                            <button className="flex-1 py-4 bg-neutral-900 text-white rounded-xl font-bold hover:bg-black transition-colors">
                                결제하기
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
