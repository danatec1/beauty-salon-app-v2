# 미장원 예약 시스템 — 요구사항 및 진행 현황

> 최종 업데이트: 2026-02-24

---

## 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 서비스명 | 미장원(헤어살롱) 온라인 예약 시스템 |
| 스택 | Next.js 14 (App Router) · TypeScript · Prisma · PostgreSQL |
| SMS | 솔라피 (Solapi) |
| 결제 | 토스페이먼츠 |
| 배포 | Vercel |

---

## 완료된 작업 ✅

### 1. DB 스키마 (`prisma/schema.prisma`)
- **User** — 고객 (phone unique)
- **Service** — 서비스 (name, duration분, price원)
- **Staff** — 직원 (name, availability 관계)
- **Booking** — 예약 (userId·staffId·serviceId, startTime·endTime, status, reminderSentAt)
- **Payment** — 결제 (bookingId 1:1, tossOrderId, amount, status)
- **Availability** — 직원 근무시간 (dayOfWeek 0~6, startTime/endTime "HH:MM")
- 인덱스: `[staffId, startTime]`, `[status, startTime]`

### 2. 예약 API

#### `GET /api/bookings/slots`
- Query: `date`, `staffId`, `serviceId`
- 직원 근무시간 조회 → 슬롯 생성 → 기존 예약 필터 → KST HH:MM 반환
- Response: `{ slots: ["09:00", "10:00", ...] }`

#### `POST /api/bookings`
- Body: `userId, staffId, serviceId, startTime`
- `prisma.$transaction`으로 race condition 방지
- 중복 시 409 Conflict 반환
- 생성 후 SMS 확인 문자 fire-and-forget 발송
- Booking status: `PENDING` (결제 전)

### 3. SMS 알림 (`lib/sms.ts`) — 솔라피
- `sendBookingConfirmation` — 예약 생성 직후
- `sendBookingCancellation` — 취소 시 (환불금액 포함)
- `sendBookingReminder` — 예약 1시간 전

#### `GET /api/notifications/remind` (크론)
- Vercel Cron: `0 * * * *` (매 정각)
- `CRON_SECRET` 헤더 인증
- 55~65분 후 예약 중 `reminderSentAt = null` 인 것만 발송
- 발송 후 `reminderSentAt` 업데이트 (중복 방지)

### 4. 예약 캘린더 UI (`BookingCalendar.jsx`)
- 4단계 플로우: 서비스 선택 → 담당자 선택 → 날짜+시간 → 확인
- 일요일·과거 날짜 선택 불가
- 슬롯 선택 후 예약 요약 카드 표시
- 완료 화면에서 SMS 미리보기
- 현재 Mock API 사용 (실제 연동 필요)

### 5. 유틸 (`lib/slots.ts`, `lib/prisma.ts`)
- `generateTimeSlots` — 근무시간 내 슬롯 Date[] 생성 (KST 기준)
- `filterBookedSlots` — 기존 예약과 겹치는 슬롯 제거
- `getStaffAvailability` — 요일별 직원 근무시간 조회
- `isSlotAvailable` — 단일 슬롯 가용 여부 확인
- Prisma 싱글톤 (개발환경 커넥션 누수 방지)

---

## 진행 중 / 미완료 🔲

### 🔲 6. 토스페이먼츠 결제 연동 ← **현재 진행**
- [ ] `POST /api/payments/confirm` — 결제 승인 webhook
- [ ] Booking status `PENDING → CONFIRMED` 전환
- [ ] 결제 완료 SMS 발송
- [ ] 결제 실패 처리
- [ ] 결제 위젯 클라이언트 코드

### 🔲 7. 예약 취소 API
- [ ] `PATCH /api/bookings/[id]/cancel`
- [ ] 방문 2시간 이내 취소 불가 처리
- [ ] 토스 환불 API 연동
- [ ] 취소 SMS 발송

### 🔲 8. 인증 (NextAuth.js)
- [ ] 고객: 전화번호 OTP 로그인
- [ ] 관리자: 이메일 로그인

### 🔲 9. 관리자 대시보드
- [ ] 오늘/주간 예약 현황
- [ ] 직원별 스케줄 뷰
- [ ] 예약 상태 수동 변경

### 🔲 10. 프론트엔드 실제 API 연동
- [ ] BookingCalendar Mock → 실제 `/api/bookings/slots` 연결
- [ ] 예약 생성 후 토스 결제 위젯 호출
- [ ] 내 예약 목록 페이지

---

## Booking 상태 흐름

```
PENDING ──결제완료──▶ CONFIRMED ──시술완료──▶ COMPLETED
   │                      │
   └──결제실패──▶ (삭제)   └──취소──▶ CANCELLED
```

---

## 환경변수 (.env.local)

```env
DATABASE_URL="postgresql://user:password@localhost:5432/salon"
SOLAPI_API_KEY=""
SOLAPI_API_SECRET=""
SOLAPI_SENDER="01012345678"
CRON_SECRET="random_secret"
TOSS_CLIENT_KEY=""          # 추가 필요
TOSS_SECRET_KEY=""          # 추가 필요
NEXT_PUBLIC_TOSS_CLIENT_KEY="" # 추가 필요
```

---

## 디렉토리 구조 (현재)

```
salon-booking/
├── app/api/
│   ├── bookings/
│   │   ├── route.ts              ✅ POST 예약 생성
│   │   └── slots/route.ts        ✅ GET 슬롯 조회
│   ├── payments/
│   │   └── confirm/route.ts      🔲 결제 승인 webhook
│   └── notifications/
│       └── remind/route.ts       ✅ 리마인더 크론
├── lib/
│   ├── prisma.ts                 ✅
│   ├── slots.ts                  ✅
│   ├── sms.ts                    ✅
│   └── toss.ts                   🔲 결제 유틸
├── components/
│   └── BookingCalendar.jsx       ✅ (Mock)
├── prisma/schema.prisma          ✅
├── vercel.json                   ✅
└── requiretxt.md                 ✅ (이 파일)
```

---

## 업데이트 — 2026-02-24 (이번 세션)

### ✅ 6. 토스페이먼츠 결제 연동 완료

| 파일 | 역할 |
|---|---|
| `lib/toss.ts` | confirmPayment, cancelPayment, getPayment 유틸 + TossError 클래스 |
| `app/api/payments/route.ts` | POST — Payment 레코드 생성, orderId 발급 |
| `app/api/payments/confirm/route.ts` | POST — 토스 승인 + DB PAID + Booking CONFIRMED + SMS |
| `components/PaymentWidget.tsx` | 결제 위젯 클라이언트 컴포넌트 |
| `app/payment/success/page.tsx` | 결제 성공 리다이렉트 페이지 (승인 API 호출) |

**스키마 변경**: Payment 모델에 `tossPaymentKey String?` 필드 추가

### ✅ 7. 예약 취소 API 완료

| 파일 | 역할 |
|---|---|
| `app/api/bookings/[id]/cancel/route.ts` | PATCH — 취소 정책 검증 + 토스 환불 + SMS |

**취소 정책**:
- 방문 2시간 이내 취소 불가 (400 반환)
- PENDING 상태 → 환불 없이 CANCELLED
- CONFIRMED 상태 → 토스 전액 환불 후 CANCELLED

### 🔲 다음 작업
- [ ] 인증 (NextAuth.js) — 전화번호 OTP 로그인
- [ ] 내 예약 목록 페이지 (`/my-bookings`)
- [ ] BookingCalendar → 실제 API 연동 (Mock 제거)
- [ ] 관리자 대시보드
