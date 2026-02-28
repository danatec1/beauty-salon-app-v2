// app/api/notifications/remind/route.ts
//
// GET /api/notifications/remind
// 예약 리마인더 크론 API
//
// Vercel Cron: 0 * * * * (매 정각)
// - CRON_SECRET 헤더 인증
// - 55~65분 후 예약 중 reminderSentAt = null 인 것만 발송
// - 발송 후 reminderSentAt 업데이트 (중복 방지)

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendBookingReminder } from "@/lib/sms";

export async function GET(req: NextRequest) {
  // ── CRON_SECRET 인증 ─────────────────────────────────────────
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret) {
    console.error("[리마인더] CRON_SECRET 환경변수가 설정되지 않았습니다.");
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 }
    );
  }

  if (authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const now = new Date();

    // 55분 후 ~ 65분 후 사이의 예약을 대상으로 함
    const reminderWindowStart = new Date(now.getTime() + 55 * 60 * 1000);
    const reminderWindowEnd = new Date(now.getTime() + 65 * 60 * 1000);

    // ── 리마인더 대상 예약 조회 ────────────────────────────────
    const bookings = await prisma.booking.findMany({
      where: {
        status: "CONFIRMED",
        reminderSentAt: null,
        startTime: {
          gte: reminderWindowStart,
          lte: reminderWindowEnd,
        },
      },
      include: {
        user: { select: { name: true, phone: true } },
        service: { select: { name: true } },
      },
    });

    if (bookings.length === 0) {
      return NextResponse.json({
        success: true,
        message: "발송할 리마인더가 없습니다.",
        count: 0,
      });
    }

    // ── 리마인더 발송 ──────────────────────────────────────────
    const results = await Promise.allSettled(
      bookings.map(async (booking) => {
        try {
          await sendBookingReminder({
            phone: booking.user.phone,
            customerName: booking.user.name,
            serviceName: booking.service.name,
            startTime: booking.startTime,
          });

          // 발송 성공 시 reminderSentAt 업데이트
          await prisma.booking.update({
            where: { id: booking.id },
            data: { reminderSentAt: new Date() },
          });

          return { bookingId: booking.id, success: true };
        } catch (err) {
          console.error(`[리마인더 발송 실패] bookingId=${booking.id}`, err);
          return { bookingId: booking.id, success: false };
        }
      })
    );

    const successCount = results.filter(
      (r) => r.status === "fulfilled" && r.value.success
    ).length;

    return NextResponse.json({
      success: true,
      message: `${successCount}/${bookings.length}건 리마인더 발송 완료`,
      count: successCount,
      total: bookings.length,
    });
  } catch (err) {
    console.error("[리마인더 크론 오류]", err);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
