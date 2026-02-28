// app/api/bookings/slots/route.ts
//
// GET /api/bookings/slots
// 예약 가능한 시간 슬롯 조회
//
// Query: date (YYYY-MM-DD), staffId, serviceId
// Response: { slots: ["09:00", "10:00", ...] }

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  generateTimeSlots,
  filterBookedSlots,
  filterPastSlots,
  formatToTimeStr,
} from "@/lib/slots";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  const staffId = searchParams.get("staffId");
  const serviceId = searchParams.get("serviceId");

  // ── 필수값 검증 ────────────────────────────────────────────
  if (!date || !staffId || !serviceId) {
    return NextResponse.json(
      { error: "date, staffId, serviceId는 필수입니다." },
      { status: 400 }
    );
  }

  // ── 날짜 형식 검증 ──────────────────────────────────────────
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    return NextResponse.json(
      { error: "date 형식은 YYYY-MM-DD 이어야 합니다." },
      { status: 400 }
    );
  }

  try {
    // ── 서비스 조회 (duration 필요) ────────────────────────────
    const service = await prisma.service.findUnique({
      where: { id: serviceId },
    });

    if (!service) {
      return NextResponse.json(
        { error: "서비스를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    // ── 직원 근무시간 조회 ─────────────────────────────────────
    const requestedDate = new Date(`${date}T00:00:00+09:00`);
    const dayOfWeek = requestedDate.getDay(); // 0=일 ~ 6=토

    const availability = await prisma.availability.findUnique({
      where: {
        staffId_dayOfWeek: {
          staffId,
          dayOfWeek,
        },
      },
    });

    if (!availability) {
      // 해당 요일에 근무하지 않음
      return NextResponse.json({ slots: [] });
    }

    // ── 슬롯 생성 ──────────────────────────────────────────────
    const allSlots = generateTimeSlots({
      date,
      startTime: availability.startTime,
      endTime: availability.endTime,
      intervalMinutes: 30, // 30분 단위 슬롯
    });

    // ── 해당 날짜의 기존 예약 조회 ─────────────────────────────
    const dayStart = new Date(`${date}T00:00:00+09:00`);
    const dayEnd = new Date(`${date}T23:59:59+09:00`);

    const existingBookings = await prisma.booking.findMany({
      where: {
        staffId,
        status: { in: ["PENDING", "CONFIRMED"] },
        startTime: { gte: dayStart, lte: dayEnd },
      },
    });

    // ── 예약된 슬롯 필터링 ─────────────────────────────────────
    let availableSlots = filterBookedSlots({
      allSlots,
      existingBookings,
      serviceDurationMinutes: service.duration,
    });

    // ── 과거 시간 필터링 ───────────────────────────────────────
    availableSlots = filterPastSlots(availableSlots);

    // ── HH:MM 형식으로 변환 ────────────────────────────────────
    const slots = availableSlots.map(formatToTimeStr);

    return NextResponse.json({ slots });
  } catch (err) {
    console.error("[슬롯 조회 오류]", err);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
