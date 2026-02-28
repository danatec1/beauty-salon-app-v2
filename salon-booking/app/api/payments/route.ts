// app/api/payments/route.ts
//
// POST /api/payments
// 결제 준비: Payment 레코드 생성 + tossOrderId 반환
// 클라이언트는 이 orderId로 토스 위젯 호출
//
// 흐름:
//   예약 확인(Step 4) → "결제하기" 클릭
//   → POST /api/payments  (orderId 발급)
//   → 토스 위젯 requestPayment()
//   → 성공 시 POST /api/payments/confirm (승인)

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { randomUUID } from "crypto";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { bookingId } = body;

  if (!bookingId) {
    return NextResponse.json({ error: "bookingId 는 필수입니다." }, { status: 400 });
  }

  // ── 예약 조회 ──────────────────────────────────────────────
  const booking = await prisma.booking.findUnique({
    where:   { id: bookingId },
    include: {
      user:    { select: { name: true } },
      service: { select: { name: true, price: true } },
    },
  });

  if (!booking) {
    return NextResponse.json({ error: "예약을 찾을 수 없습니다." }, { status: 404 });
  }

  if (booking.status !== "PENDING") {
    return NextResponse.json(
      { error: "이미 처리된 예약입니다." },
      { status: 400 }
    );
  }

  // ── 기존 Payment가 있으면 재사용 ──────────────────────────
  const existing = await prisma.payment.findUnique({
    where: { bookingId },
  });

  if (existing && existing.status === "PENDING") {
    return NextResponse.json({
      orderId:   existing.tossOrderId,
      amount:    existing.amount,
      orderName: `${booking.service.name} - ${booking.user.name}`,
    });
  }

  // ── 새 Payment 생성 ───────────────────────────────────────
  // orderId: 토스 정책 - 영문·숫자·하이픈만, 6~64자
  const orderId = `order-${randomUUID().replace(/-/g, "").slice(0, 20)}`;

  await prisma.payment.create({
    data: {
      bookingId,
      amount:      booking.service.price,
      status:      "PENDING",
      tossOrderId: orderId,
    },
  });

  return NextResponse.json({
    orderId,
    amount:    booking.service.price,
    orderName: `${booking.service.name} - ${booking.user.name}`,
  });
}
