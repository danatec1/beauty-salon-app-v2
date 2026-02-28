"use client";
// app/payment/success/page.tsx
// 토스가 결제 성공 후 리다이렉트하는 페이지
// URL 예: /payment/success?paymentKey=...&orderId=...&amount=...&bookingId=...

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// Suspense로 감싸야 하는 컴포넌트 분리
function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const paymentKey = searchParams.get("paymentKey");
    const orderId = searchParams.get("orderId");
    const amount = searchParams.get("amount");

    if (!paymentKey || !orderId || !amount) {
      setErrorMsg("결제 정보가 올바르지 않습니다.");
      setStatus("error");
      return;
    }

    // 서버에 최종 승인 요청
    fetch("/api/payments/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentKey, orderId, amount: Number(amount) }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStatus("success");
          // 3초 후 예약 상세 페이지로 이동
          setTimeout(() => {
            router.push("/my-bookings");
          }, 3000);
        } else {
          setErrorMsg(data.error ?? "결제 승인에 실패했습니다.");
          setStatus("error");
        }
      })
      .catch(() => {
        setErrorMsg("서버 오류가 발생했습니다.");
        setStatus("error");
      });
  }, [router, searchParams]);

  return (
    <div style={containerStyle}>
      {status === "loading" && (
        <>
          <div style={spinnerStyle} />
          <p style={subTextStyle}>결제를 확인하고 있습니다...</p>
        </>
      )}

      {status === "success" && (
        <>
          <div style={iconStyle}>✓</div>
          <h1 style={titleStyle}>결제 완료</h1>
          <p style={subTextStyle}>예약이 확정되었습니다.<br />SMS로 확인 문자가 발송됩니다.</p>
          <p style={redirectStyle}>잠시 후 예약 목록으로 이동합니다...</p>
        </>
      )}

      {status === "error" && (
        <>
          <div style={{ ...iconStyle, background: "#fee2e2", color: "#dc2626" }}>✗</div>
          <h1 style={titleStyle}>결제 실패</h1>
          <p style={subTextStyle}>{errorMsg}</p>
          <button style={btnStyle} onClick={() => router.back()}>
            다시 시도하기
          </button>
        </>
      )}
    </div>
  );
}

// 로딩 폴백 컴포넌트
function LoadingFallback() {
  return (
    <div style={containerStyle}>
      <div style={spinnerStyle} />
      <p style={subTextStyle}>로딩 중...</p>
    </div>
  );
}

// 메인 페이지 컴포넌트 - Suspense로 감싸기
export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <PaymentSuccessContent />
    </Suspense>
  );
}

const containerStyle: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  background: "#f5f0eb",
  fontFamily: "sans-serif",
  padding: "2rem",
};
const iconStyle: React.CSSProperties = {
  width: 72,
  height: 72,
  borderRadius: "50%",
  background: "#1a1a1a",
  color: "#c8a97e",
  fontSize: 32,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "1.5rem",
};
const titleStyle: React.CSSProperties = {
  fontSize: 24, fontWeight: 700, color: "#1a1a1a", marginBottom: "0.5rem",
};
const subTextStyle: React.CSSProperties = {
  fontSize: 14, color: "#777", lineHeight: 1.8, textAlign: "center",
};
const redirectStyle: React.CSSProperties = {
  fontSize: 12, color: "#bbb", marginTop: "1rem",
};
const btnStyle: React.CSSProperties = {
  marginTop: "1.5rem", padding: "0.75rem 2rem",
  background: "#1a1a1a", color: "#f5f0eb",
  border: "none", borderRadius: 2, cursor: "pointer", fontSize: 14,
};
const spinnerStyle: React.CSSProperties = {
  width: 40, height: 40,
  border: "3px solid #e8e0d5",
  borderTop: "3px solid #c8a97e",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
  marginBottom: "1rem",
};
