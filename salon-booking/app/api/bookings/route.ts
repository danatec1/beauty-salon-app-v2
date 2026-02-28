// app/api/bookings/route.ts
//
// POST /api/bookings
// 예약 생성 API
//
// Body: { userId, staffId, serviceId, startTime }
// - $transaction으로 race condition 방지
// - 중복 시 409 Conflict 반환
// - 생성 후 SMS 확인 문자 fire-and-forget 발송
// - Booking status: PENDING (결제 전)

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendBookingConfirmation } from "@/lib/sms";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, staffId, serviceId, startTime } = body;

    // ── 필수값 검증 ────────────────────────────────────────────
    if (!userId || !staffId || !serviceId || !startTime) {
      return NextResponse.json(
        { error: "userId, staffId, serviceId, startTime은 필수입니다." },
        { status: 400 }
      );
    }

    const startDateTime = new Date(startTime);
    if (isNaN(startDateTime.getTime())) {
      return NextResponse.json(
        { error: "startTime 형식이 올바르지 않습니다." },
        { status: 400 }
      );
    }

    // ── 과거 시간 예약 방지 ────────────────────────────────────
    if (startDateTime <= new Date()) {
      return NextResponse.json(
        { error: "과거 시간에는 예약할 수 없습니다." },
        { status: 400 }
      );
    }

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

    const endDateTime = new Date(
      startDateTime.getTime() + service.duration * 60 * 1000
    );

    // ── 트랜잭션으로 중복 예약 방지 ────────────────────────────
    const booking = await prisma.$transaction(async (tx) => {
      // 해당 시간에 겹치는 예약이 있는지 확인
      const overlapping = await tx.booking.findFirst({
        where: {
          staffId,
          status: { in: ["PENDING", "CONFIRMED"] },
          OR: [
            {
              // 기존 예약이 새 예약 시간과 겹치는 경우
              AND: [
                { startTime: { lt: endDateTime } },
                { endTime: { gt: startDateTime } },
              ],
            },
          ],
        },
      });

      if (overlapping) {
        throw new Error("CONFLICT");
      }

      // 예약 생성
      return tx.booking.create({
        data: {
          userId,
          staffId,
          serviceId,
          startTime: startDateTime,
          endTime: endDateTime,
          status: "PENDING",
        },
        include: {
          user: { select: { name: true, phone: true } },
          staff: { select: { name: true } },
          service: { select: { name: true, price: true } },
        },
      });
    });

    // ── SMS 확인 문자 발송 (fire-and-forget) ──────────────────
    sendBookingConfirmation({
      phone: booking.user.phone,
      customerName: booking.user.name,
      serviceName: booking.service.name,
      staffName: booking.staff.name,
      startTime: booking.startTime,
    }).catch((err) => console.error("[예약 확인 SMS 실패]", err));

    return NextResponse.json({
      success: true,
      booking: {
        id: booking.id,
        startTime: booking.startTime,
        endTime: booking.endTime,
        status: booking.status,
        service: booking.service,
        staff: booking.staff,
      },
    });
  } catch (err) {
    if (err instanceof Error && err.message === "CONFLICT") {
      return NextResponse.json(
        { error: "해당 시간에 이미 예약이 있습니다." },
        { status: 409 }
      );
    }

    console.error("[예약 생성 오류]", err);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
