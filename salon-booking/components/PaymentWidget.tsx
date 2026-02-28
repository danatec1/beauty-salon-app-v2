"use client";
// components/PaymentWidget.tsx
//
// 토스페이먼츠 결제 위젯 컴포넌트
// 사용법:
//   <PaymentWidget bookingId="..." onSuccess={(bookingId) => router.push('/booking/complete')} />
//
// 설치: pnpm add @tosspayments/tosspayments-sdk

import { useEffect, useState } from "react";
import { loadTossPayments } from "@tosspayments/tosspayments-sdk";

interface Props {
  bookingId: string;
  customerName: string;
  onSuccess?: (bookingId: string) => void;
  onFail?: (error: string) => void;
}

export default function PaymentWidget({ bookingId, customerName, onSuccess, onFail }: Props) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [orderInfo, setOrderInfo] = useState<{ orderId: string; amount: number; orderName: string } | null>(null);
  const [paying, setPaying] = useState(false);

  // ── 결제 준비: orderId 발급 ────────────────────────────────
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/payments", {
          method:  "POST",
          headers: { "Content-Type": "application/json" },
          body:    JSON.stringify({ bookingId }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error ?? "결제 준비에 실패했습니다.");
        }

        const data = await res.json();
        setOrderInfo(data);
      } catch (e) {
        const message = e instanceof Error ? e.message : "결제 준비에 실패했습니다.";
        setError(message);
      } finally {
        setLoading(false);
      }
    })();
  }, [bookingId]);

  // ── 결제 실행 ─────────────────────────────────────────────
  const handlePay = async () => {
    if (!orderInfo) return;
    setPaying(true);

    try {
      const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY;
      if (!clientKey) {
        throw new Error("결제 설정이 올바르지 않습니다.");
      }

      const toss = await loadTossPayments(clientKey);

      // 결제 인스턴스 생성 후 결제 요청 (신규 SDK API)
      const payment = toss.payment({
        customerKey: bookingId, // 고객 식별키로 bookingId 사용
      });

      await payment.requestPayment({
        method: "CARD",
        amount: {
          currency: "KRW",
          value: orderInfo.amount,
        },
        orderId: orderInfo.orderId,
        orderName: orderInfo.orderName,
        customerName,
        // 결제 완료 후 이동할 URL (승인 API 호출)
        successUrl: `${window.location.origin}/payment/success?bookingId=${bookingId}`,
        failUrl: `${window.location.origin}/payment/fail?bookingId=${bookingId}`,
      });

    } catch (e) {
      // 사용자가 결제 창을 닫거나 실패한 경우
      const error = e as { code?: string; message?: string };
      if (error.code !== "USER_CANCEL") {
        const message = error.message ?? "결제 중 오류가 발생했습니다.";
        setError(message);
        onFail?.(message);
      }
      setPaying(false);
    }
  };

  if (loading) return <PaymentSkeleton />;

  if (error) {
    return (
      <div style={styles.errorBox}>
        <span style={styles.errorIcon}>⚠️</span>
        <p style={styles.errorText}>{error}</p>
      </div>
    );
  }

  if (!orderInfo) return null;

  return (
    <div style={styles.container}>
      {/* 결제 요약 */}
      <div style={styles.summary}>
        <div style={styles.summaryRow}>
          <span style={styles.label}>서비스</span>
          <span style={styles.value}>{orderInfo.orderName}</span>
        </div>
        <div style={styles.divider} />
        <div style={styles.summaryRow}>
          <span style={styles.label}>결제 금액</span>
          <span style={styles.amount}>{orderInfo.amount.toLocaleString()}원</span>
        </div>
      </div>

      {/* 안내 문구 */}
      <p style={styles.notice}>
        카드 · 계좌이체 · 간편결제 모두 지원합니다.
        <br />
        결제 완료 후 SMS로 예약 확인 문자가 발송됩니다.
      </p>

      {/* 결제 버튼 */}
      <button
        style={{ ...styles.payButton, opacity: paying ? 0.7 : 1 }}
        onClick={handlePay}
        disabled={paying}
      >
        {paying ? "결제 처리 중..." : `${orderInfo.amount.toLocaleString()}원 결제하기`}
      </button>
    </div>
  );
}

// ── 스켈레톤 ──────────────────────────────────────────────────
function PaymentSkeleton() {
  return (
    <div style={styles.container}>
      {[1, 2].map((i) => (
        <div key={i} style={styles.skeletonRow} />
      ))}
    </div>
  );
}

// ── 스타일 ────────────────────────────────────────────────────
const styles: Record<string, React.CSSProperties> = {
  container: {
    background: "#fff",
    border:     "1px solid #e8e0d5",
    borderRadius: 4,
    padding:    "1.5rem",
  },
  summary: {
    marginBottom: "1rem",
  },
  summaryRow: {
    display:        "flex",
    justifyContent: "space-between",
    alignItems:     "center",
    padding:        "0.5rem 0",
  },
  divider: {
    height:     1,
    background: "#f0e8de",
    margin:     "0.25rem 0",
  },
  label: {
    fontSize: 13,
    color:    "#999",
  },
  value: {
    fontSize:   13,
    fontWeight: 600,
    color:      "#1a1a1a",
  },
  amount: {
    fontSize:   18,
    fontWeight: 700,
    color:      "#c8a97e",
  },
  notice: {
    fontSize:   11,
    color:      "#aaa",
    lineHeight: 1.8,
    marginBottom: "1.2rem",
  },
  payButton: {
    width:        "100%",
    background:   "#1a1a1a",
    color:        "#f5f0eb",
    border:       "none",
    borderRadius: 2,
    padding:      "0.85rem",
    fontSize:     15,
    fontWeight:   600,
    cursor:       "pointer",
    transition:   "background 0.2s",
  },
  errorBox: {
    background: "#fef2f2",
    border:     "1px solid #fca5a5",
    borderRadius: 4,
    padding:    "1rem",
    textAlign:  "center",
  },
  errorIcon: { fontSize: 24, display: "block", marginBottom: "0.5rem" },
  errorText:  { fontSize: 13, color: "#dc2626" },
  skeletonRow: {
    height:       40,
    background:   "#f0f0f0",
    borderRadius: 4,
    marginBottom: "0.75rem",
    animation:    "pulse 1.5s infinite",
  },
};
