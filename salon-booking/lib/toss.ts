// lib/toss.ts — 토스페이먼츠 결제 유틸
//
// 필요한 환경변수:
//   TOSS_SECRET_KEY=test_sk_...          (서버 전용)
//   NEXT_PUBLIC_TOSS_CLIENT_KEY=test_ck_... (클라이언트)

const TOSS_API = "https://api.tosspayments.com/v1";

// Base64 인코딩된 Basic Auth 헤더 생성
function tossAuthHeader(): string {
  const secret = process.env.TOSS_SECRET_KEY;
  if (!secret) {
    throw new Error("TOSS_SECRET_KEY 환경변수가 설정되지 않았습니다.");
  }
  const encoded = Buffer.from(`${secret}:`).toString("base64");
  return `Basic ${encoded}`;
}

// ─────────────────────────────────────────────────────────────
// 결제 승인 요청
// ─────────────────────────────────────────────────────────────
export async function confirmPayment(params: {
  paymentKey: string;
  orderId: string;
  amount: number;
}): Promise<TossPaymentResult> {
  const res = await fetch(`${TOSS_API}/payments/confirm`, {
    method: "POST",
    headers: {
      Authorization: tossAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new TossError(data.code, data.message);
  }

  return data as TossPaymentResult;
}

// ─────────────────────────────────────────────────────────────
// 결제 취소 (환불) 요청
// ─────────────────────────────────────────────────────────────
export async function cancelPayment(params: {
  paymentKey: string;
  cancelReason: string;
  cancelAmount?: number;   // 생략 시 전액 환불
}): Promise<TossPaymentResult> {
  const { paymentKey, cancelReason, cancelAmount } = params;

  const body: Record<string, unknown> = { cancelReason };
  if (cancelAmount !== undefined) body.cancelAmount = cancelAmount;

  const res = await fetch(`${TOSS_API}/payments/${paymentKey}/cancel`, {
    method: "POST",
    headers: {
      Authorization: tossAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new TossError(data.code, data.message);
  }

  return data as TossPaymentResult;
}

// ─────────────────────────────────────────────────────────────
// 결제 정보 조회
// ─────────────────────────────────────────────────────────────
export async function getPayment(paymentKey: string): Promise<TossPaymentResult> {
  const res = await fetch(`${TOSS_API}/payments/${paymentKey}`, {
    headers: { Authorization: tossAuthHeader() },
  });

  const data = await res.json();
  if (!res.ok) throw new TossError(data.code, data.message);
  return data;
}

// ─────────────────────────────────────────────────────────────
// 커스텀 에러 클래스
// ─────────────────────────────────────────────────────────────
export class TossError extends Error {
  constructor(
    public readonly code: string,
    message: string
  ) {
    super(message);
    this.name = "TossError";
  }
}

// ─────────────────────────────────────────────────────────────
// 타입 정의
// ─────────────────────────────────────────────────────────────
export interface TossPaymentResult {
  paymentKey: string;
  orderId: string;
  orderName: string;
  status: "READY" | "IN_PROGRESS" | "WAITING_FOR_DEPOSIT" | "DONE" | "CANCELED" | "PARTIAL_CANCELED" | "ABORTED" | "EXPIRED";
  requestedAt: string;
  approvedAt?: string;
  totalAmount: number;
  method: string;
  card?: {
    number: string;
    installmentPlanMonths: number;
    approveNo: string;
  };
  cancels?: Array<{
    cancelAmount: number;
    cancelReason: string;
    canceledAt: string;
  }>;
}
