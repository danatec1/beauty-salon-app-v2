import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { createPayment, confirmPayment, generateOrderId } from '@/lib/payment';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { reservationId, amount, orderName } = await req.json();

    const reservation = await prisma.reservation.findUnique({
      where: { id: reservationId },
      include: { user: true, shop: true },
    });

    if (!reservation) {
      return NextResponse.json({ error: 'Reservation not found' }, { status: 404 });
    }

    if (reservation.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const orderId = generateOrderId();
    const successUrl = `${process.env.NEXTAUTH_URL}/payment/success?orderId=${orderId}&reservationId=${reservationId}`;
    const failUrl = `${process.env.NEXTAUTH_URL}/payment/fail?orderId=${orderId}`;

    const paymentData = await createPayment({
      orderId,
      amount,
      orderName,
      customerEmail: session.user.email,
      customerName: session.user.name,
      successUrl,
      failUrl,
    });

    return NextResponse.json(paymentData);
  } catch (error) {
    console.error('Payment error:', error);
    return NextResponse.json({ error: 'Payment failed' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { paymentKey, orderId, amount, reservationId } = await req.json();

    const result = await confirmPayment({
      paymentKey,
      orderId,
      amount,
    });

    if (result.errorCode) {
      return NextResponse.json({ error: result.errorCode, message: result.errorMessage }, { status: 400 });
    }

    await prisma.reservation.update({
      where: { id: reservationId },
      data: { status: 'CONFIRMED' },
    });

    const pointsEarned = Math.floor(amount * 0.05);
    await prisma.user.update({
      where: { id: session.user.id },
      data: { points: { increment: pointsEarned } },
    });

    return NextResponse.json({ success: true, result, pointsEarned });
  } catch (error) {
    console.error('Payment confirm error:', error);
    return NextResponse.json({ error: 'Payment confirmation failed' }, { status: 500 });
  }
}
