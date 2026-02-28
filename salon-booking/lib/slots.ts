// lib/slots.ts - 슬롯 생성 및 필터링 유틸리티
// KST (Asia/Seoul) 기준 처리

import { Booking } from "@prisma/client";

/**
 * 특정 날짜와 근무 시간에 대해 가능한 시간 슬롯 배열을 생성합니다.
 */
export function generateTimeSlots(params: {
    date: string; // YYYY-MM-DD
    startTime: string; // HH:MM
    endTime: string; // HH:MM
    intervalMinutes: number;
}): Date[] {
    const { date, startTime, endTime, intervalMinutes } = params;
    const slots: Date[] = [];

    const start = new Date(`${date}T${startTime}:00+09:00`);
    const end = new Date(`${date}T${endTime}:00+09:00`);

    let current = new Date(start);
    while (current < end) {
        slots.push(new Date(current));
        current.setMinutes(current.getMinutes() + intervalMinutes);
    }

    return slots;
}

/**
 * 이미 예약된 슬롯을 제외하고 가용 슬롯만 필터링합니다.
 */
export function filterBookedSlots(params: {
    allSlots: Date[];
    existingBookings: Booking[];
    serviceDurationMinutes: number;
}): Date[] {
    const { allSlots, existingBookings, serviceDurationMinutes } = params;

    return allSlots.filter((slotStart) => {
        const slotEnd = new Date(slotStart.getTime() + serviceDurationMinutes * 60 * 1000);

        // 기존 예약 중 하나라도 겹치면 안 됨
        const isOverlapping = existingBookings.some((booking) => {
            // (StartA < EndB) && (EndA > StartB)
            return slotStart < booking.endTime && slotEnd > booking.startTime;
        });

        return !isOverlapping;
    });
}

/**
 * 현재 시간 이후의 슬롯만 반환합니다.
 */
export function filterPastSlots(slots: Date[]): Date[] {
    const now = new Date();
    return slots.filter((slot) => slot > now);
}

/**
 * Date 객체를 "HH:MM" 문자열로 변환합니다.
 */
export function formatToTimeStr(date: Date): string {
    return date.toLocaleTimeString("ko-KR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Seoul",
    });
}
