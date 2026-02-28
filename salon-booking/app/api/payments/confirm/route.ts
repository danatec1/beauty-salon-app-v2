// app/api/payments/confirm/route.ts
//
// POST /api/payments/confirm
// 토스페이먼츠 결제 승인 처리
//
// 흐름:
//   클라이언트 결제 완료
//   → 토스가 successUrl로 paymentKey·orderId·amount 전달
//   → 클라이언트가 이 엔드포인트 호출
//   → 토스 서버 승인 요청
//   → DB: Payment PAID + Booking CONFIRMED
//   → SMS 확인 발송

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { confirmPayment, TossError } from "@/lib/toss";
import { sendBookingConfirmation } from "@/lib/sms";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { paymentKey, orderId, amount } = body;

  // ── 필수값 검증 ────────────────────────────────────────────
  if (!paymentKey || !orderId || !amount) {
    return NextResponse.json(
      { error: "paymentKey, orderId, amount 는 필수입니다." },
      { status: 400 }
    );
  }

  // ── DB에서 Payment·Booking 조회 ────────────────────────────
  const payment = await prisma.payment.findUnique({
    where: { tossOrderId: orderId },
    include: {
      booking: {
        include: {
          user:    { select: { name: true, phone: true } },
          staff:   { select: { name: true } },
          service: { select: { name: true, price: true } },
        },
      },
    },
  });

  if (!payment) {
    return NextResponse.json({ error: "결제 정보를 찾을 수 없습니다." }, { status: 404 });
  }

  // ── 금액 위변조 방지 ────────────────────────────────────────
  if (payment.amount !== Number(amount)) {
    return NextResponse.json(
      { error: "결제 금액이 일치하지 않습니다." },
      { status: 400 }
    );
  }

  // ── 중복 처리 방지 ──────────────────────────────────────────
  if (payment.status === "PAID") {
    return NextResponse.json({ message: "이미 처리된 결제입니다.", payment });
  }

  // ── 토스 서버 승인 요청 + DB 업데이트 (트랜잭션) ──────────
  try {
    const tossResult = await confirmPayment({ paymentKey, orderId, amount: Number(amount) });

    const [updatedPayment] = await prisma.$transaction([
      // Payment: PAID 처리
      prisma.payment.update({
        where: { tossOrderId: orderId },
        data: {
          status:         "PAID",
          tossPaymentKey: tossResult.paymentKey,
          paidAt:    new Date(tossResult.approvedAt!),
        },
      }),
      // Booking: CONFIRMED 전환
      prisma.booking.update({
        where: { id: payment.bookingId },
        data:  { status: "CONFIRMED" },
      }),
    ]);

    // ── 결제 완료 SMS 발송 (비동기) ─────────────────────────
    sendBookingConfirmation({
      phone:        payment.booking.user.phone,
      customerName: payment.booking.user.name,
      serviceName:  payment.booking.service.name,
      staffName:    payment.booking.staff.name,
      startTime:    payment.booking.startTime,
    }).catch((err) => console.error("[결제완료 SMS 실패]", err));

    return NextResponse.json({
      success: true,
      bookingId: payment.bookingId,
      payment:   updatedPayment,
    });

  } catch (err) {
    if (err instanceof TossError) {
      console.error("[토스 승인 실패]", err.code, err.message);

      // 승인 실패 시 Booking을 CANCELLED 처리
      await prisma.booking.update({
        where: { id: payment.bookingId },
        data:  { status: "CANCELLED" },
      }).catch(() => {});

      return NextResponse.json(
        { error: err.message, code: err.code },
        { status: 400 }
      );
    }

    console.error("[결제 승인 서버 오류]", err);
    return NextResponse.json({ error: "서버 오류가 발생했습니다." }, { status: 500 });
  }
}
