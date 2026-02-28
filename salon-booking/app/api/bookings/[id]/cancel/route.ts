// app/api/bookings/[id]/cancel/route.ts
//
// PATCH /api/bookings/[id]/cancel
// 예약 취소 + 토스 환불 처리
//
// 정책:
//   - 방문 2시간 이내 취소 불가
//   - 결제 전(PENDING) → 그냥 CANCELLED
//   - 결제 후(CONFIRMED) → 토스 환불 후 CANCELLED

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cancelPayment, TossError } from "@/lib/toss";
import { sendBookingCancellation } from "@/lib/sms";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const cancelReason = body.reason ?? "고객 요청 취소";

  // ── 예약 조회 ──────────────────────────────────────────────
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: {
      user: { select: { name: true, phone: true } },
      service: { select: { name: true } },
      payment: true,
    },
  });

  if (!booking) {
    return NextResponse.json({ error: "예약을 찾을 수 없습니다." }, { status: 404 });
  }

  // ── 취소 가능 상태 확인 ────────────────────────────────────
  if (!["PENDING", "CONFIRMED"].includes(booking.status)) {
    return NextResponse.json(
      { error: "취소할 수 없는 예약 상태입니다." },
      { status: 400 }
    );
  }

  // ── 방문 2시간 이내 취소 불가 ─────────────────────────────
  const now = new Date();
  const cutoffTime = new Date(booking.startTime.getTime() - 2 * 60 * 60 * 1000);

  if (now >= cutoffTime) {
    return NextResponse.json(
      { error: "방문 2시간 이내에는 취소할 수 없습니다." },
      { status: 400 }
    );
  }

  try {
    let refundAmount: number | undefined;

    // ── 결제가 완료된 경우 → 토스 환불 ─────────────────────
    if (booking.status === "CONFIRMED" && booking.payment?.status === "PAID") {
      await cancelPayment({
        paymentKey: booking.payment.tossPaymentKey!,
        cancelReason,
      });

      refundAmount = booking.payment.amount;

      // ── 트랜잭션으로 Payment + Booking 원자적 업데이트 ────
      await prisma.$transaction([
        prisma.payment.update({
          where: { id: booking.payment.id },
          data: { status: "REFUNDED" },
        }),
        prisma.booking.update({
          where: { id },
          data: { status: "CANCELLED" },
        }),
      ]);
    } else {
      // ── 결제 전 취소 → Booking만 CANCELLED ─────────────────
      await prisma.booking.update({
        where: { id },
        data: { status: "CANCELLED" },
      });
    }

    // ── 취소 SMS 발송 (비동기) ────────────────────────────
    sendBookingCancellation({
      phone: booking.user.phone,
      customerName: booking.user.name,
      serviceName: booking.service.name,
      startTime: booking.startTime,
      refundAmount,
    }).catch((err) => console.error("[취소 SMS 실패]", err));

    return NextResponse.json({
      success: true,
      bookingId: id,
      refundAmount: refundAmount ?? 0,
    });

  } catch (err) {
    if (err instanceof TossError) {
      console.error("[토스 환불 실패]", err.code, err.message);
      return NextResponse.json(
        { error: `환불 처리 실패: ${err.message}`, code: err.code },
        { status: 400 }
      );
    }
    console.error("[취소 처리 서버 오류]", err);
    return NextResponse.json({ error: "서버 오류가 발생했습니다." }, { status: 500 });
  }
}
