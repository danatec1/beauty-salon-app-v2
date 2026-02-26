import { v4 as uuidv4 } from 'uuid';

const TOSS_CLIENT_KEY = process.env.TOSS_CLIENT_KEY!;
const TOSS_SECRET_KEY = process.env.TOSS_SECRET_KEY!;
const TOSS_API_URL = 'https://api.tosspayments.com';

interface PaymentRequest {
  orderId: string;
  amount: number;
  orderName: string;
  customerEmail: string;
  customerName: string;
  successUrl: string;
  failUrl: string;
}

interface PaymentConfirmRequest {
  paymentKey: string;
  orderId: string;
  amount: number;
}

export async function createPayment(request: PaymentRequest) {
  const response = await fetch(`${TOSS_API_URL}/v1/payments`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(`${TOSS_SECRET_KEY}:`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...request,
      card: {
        useCardPoint: false,
      },
    }),
  });

  return response.json();
}

export async function confirmPayment(request: PaymentConfirmRequest) {
  const response = await fetch(`${TOSS_API_URL}/v1/payments/confirm`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(`${TOSS_SECRET_KEY}:`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  return response.json();
}

export async function cancelPayment(paymentKey: string, cancelReason: string, cancelAmount: number) {
  const response = await fetch(`${TOSS_API_URL}/v1/payments/${paymentKey}/cancel`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(`${TOSS_SECRET_KEY}:`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      cancelReason,
      cancelAmount,
    }),
  });

  return response.json();
}

export function generateOrderId(): string {
  return `meeon_${uuidv4().slice(0, 8)}`;
}

export { TOSS_CLIENT_KEY };
