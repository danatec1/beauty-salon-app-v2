# 미온 (MeeOn) - 미장원 예약 앱 운영 매뉴얼

## 1. 프로젝트 개요

### 1.1 서비스简介
- **프로젝트명**: 미온 (MeeOn)
- **유형**: PWA 웹 앱 (크로스플랫폼)
- **대상**: 고객 + 사장님 (듀얼 플랫폼)
- **핵심 기능**: 예약 시스템, 멤버십/결제, 포트폴리오/리뷰

### 1.2 기술 스택

| 구분 | 기술 |
|------|------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State Management | Zustand |
| Database | PostgreSQL (Prisma ORM) |
| Authentication | NextAuth.js (Credentials) |
| Payment | Toss Payments |
| PWA | manifest.json |

---

## 2. 페이지 구조

```
src/app/
├── page.tsx                           # 홈 (고객)
│
├── search/
│   └── page.tsx                       # 매장 검색
│
├── shop/
│   └── [id]/
│       └── page.tsx                   # 매장 상세 (포트폴리오, 리뷰)
│
├── book/
│   └── page.tsx                       # 예약하기 (4단계)
│                                       # 1. 스타일리스트 선택 → 2. 메뉴 선택 → 3. 날짜/시간 → 4. 확인
│
├── login/
│   └── page.tsx                       # 로그인
│
├── register/
│   └── page.tsx                       # 회원가입
│
├── mypage/
│   ├── page.tsx                       # 마이페이지 (프로필, 메뉴)
│   ├── points/
│   │   └── page.tsx                   # 포인트/쿠폰
│   └── reservations/
│       └── page.tsx                   # 예약 목록
│
├── dashboard/                         # 사장님 모드
│   └── page.tsx                       # 대시보드 (오늘 예약, 매출, 쿠폰)
│
└── api/
    ├── auth/
    │   ├── [...nextauth]/
    │   │   └── route.ts                # NextAuth API
    │   └── register/
    │       └── route.ts                # 회원가입 API
    │
    └── payment/
        └── route.ts                    # Toss 결제 API
```

---

## 3. 데이터베이스 스키마

### 3.1 ERD 다이어그램

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    User     │       │    Shop    │       │  Stylist    │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id          │       │ id          │       │ id          │
│ email       │       │ name        │       │ shopId (FK) │
│ password    │       │ address     │       │ name        │
│ name        │       │ district    │       │ experience  │
│ phone       │       │ rating      │       │ specialty   │
│ role        │       │ reviewCount │       │ image       │
│ points      │       │ openTime    │       │ rating      │
│ shopId (FK) │◄─────│ closeTime   │       └──────┬──────┘
└──────┬──────┘       │ category    │              │
       │              │ priceRange  │       ┌──────▼──────┐
       │              └─────────────┘       │ Reservation │
       │                     │              ├─────────────┤
       │              ┌──────▼──────┐       │ shopId (FK) │
       │              │    Menu     │       │ stylistId   │
       │              ├─────────────┤       │ menuId (FK) │
       │              │ id          │       │ userId (FK) │
       │              │ shopId (FK) │       │ date        │
       │              │ name        │       │ time        │
       │              │ price       │       │ status      │
       │              │ duration    │       │ totalPrice  │
       │              │ category    │       │ couponId    │
       │              └─────────────┘       └──────┬──────┘
       │                               │              │
       │       ┌─────────────┐         │       ┌──────▼──────┐
       └──────►│  UserCoupon │         │       │   Coupon    │
               ├─────────────┤         │       ├─────────────┤
               │ userId (FK) │         │       │ shopId (FK) │
               │ couponId(FK)│         │       │ name        │
               │ used        │         │       │ discount    │
               └─────────────┘         │       │ minPrice    │
                                     │       │ validUntil  │
       ┌─────────────┐               │       │ totalCount  │
       │   Review   │               │       │ usedCount   │
       ├─────────────┤               │       └─────────────┘
       │ shopId (FK)│               │
       │ userId (FK)│               │       ┌─────────────┐
       │ rating     │               │       │  Portfolio  │
       │ content    │               │       ├─────────────┤
       │ createdAt  │               │       │ shopId (FK) │
       └─────────────┘               │       │ stylistId   │
                                     │       │ image       │
                                     │       │ description │
                                     │       │ likes       │
                                     │       └─────────────┘
                                     │
                                     └───────────────────────┐
                                                          │
                                              ┌───────────┴───────────┐
                                              │    ReservationStatus  │
                                              ├───────────────────────┤
                                              │ PENDING               │
                                              │ CONFIRMED             │
                                              │ COMPLETED             │
                                              │ CANCELLED             │
                                              └───────────────────────┘
```

### 3.2 Prisma Schema

```prisma
// src/prisma/schema.prisma 주요 모델

model User {
  id        String    @id @default(cuid())
  email     String    @unique
  password  String
  name      String
  phone     String?
  role      Role      @default(CUSTOMER)  // CUSTOMER, OWNER, ADMIN
  shopId    String?
  shop      Shop?     @relation(fields: [shopId], references: [id])
  points    Int       @default(0)
  createdAt DateTime  @default(now())
}

enum Role {
  CUSTOMER
  OWNER
  ADMIN
}

model Shop {
  id          String   @id @default(cuid())
  name        String
  address     String
  district    String
  rating      Float    @default(0)
  reviewCount Int      @default(0)
  openTime    String
  closeTime   String
  category    String[]
  stylists    Stylist[]
  menus       Menu[]
  reservations Reservation[]
  reviews     Review[]
  portfolios  Portfolio[]
  coupons     Coupon[]
}

model Reservation {
  id          String            @id @default(cuid())
  shopId      String
  shop        Shop              @relation(fields: [shopId], references: [id])
  stylistId   String
  stylist     Stylist           @relation(fields: [stylistId], references: [id])
  menuId      String
  menu        Menu              @relation(fields: [menuId], references: [id])
  userId      String
  user        User              @relation(fields: [userId], references: [id])
  date        String
  time        String
  status      ReservationStatus @default(PENDING)
  totalPrice  Int
  couponId    String?
}

enum ReservationStatus {
  PENDING
  CONFIRMED
  COMPLETED
  CANCELLED
}
```

---

## 4. 설치 및 실행

### 4.1 필수 요구사항
- Node.js 18+
- PostgreSQL 14+
- npm 또는 yarn

### 4.2 설치 steps

```bash
# 1. 프로젝트 복제
git clone https://github.com/danatec1/beauty-salon-app-v2.git
cd meeon

# 2. 의존성 설치
npm install

# 3. 환경 변수 설정
cp .env .env.local
```

### 4.3 환경 변수 설정

```env
# .env.local

# 데이터베이스 (필수)
DATABASE_URL="postgresql://user:password@localhost:5432/meeon?schema=public"

# NextAuth (필수)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-in-production"

# Toss Payments (결제 테스트)
TOSS_CLIENT_KEY="test_ck_..."
TOSS_SECRET_KEY="test_sk_..."

# Supabase (선택 - 이미지 스토리지)
NEXT_PUBLIC_SUPABASE_URL="https://xxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="xxx"
```

### 4.4 데이터베이스 설정

```bash
# Prisma Client 생성
npx prisma generate

# DB 스키마 적용 (테이블 생성)
npx prisma db push

# (선택) 시드 데이터 삽입
npx prisma db seed
```

### 4.5 개발 서버 실행

```bash
npm run dev
```

- **웹**: http://localhost:3000
- **API**: http://localhost:3000/api/*

---

## 5. 주요 기능 설명

### 5.1 인증 (Authentication)

#### 회원가입
- **Endpoint**: `POST /api/auth/register`
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "name": "홍길동",
    "phone": "010-1234-5678",
    "role": "CUSTOMER"  // 또는 "OWNER"
  }
  ```

#### 로그인
- **Endpoint**: `POST /api/auth/signin` (NextAuth)
- **Credentials**: email, password
- **Session**: JWT 기반

### 5.2 예약 시스템

#### 예약流程
1. **매장 선택** → 매장 상세 페이지에서 "예약하기" 클릭
2. **스타일리스트 선택** → 해당 매장의 스타일리스트 목록
3. **메뉴 선택** → 시술 메뉴 (커트, 염색, 펌 등)
4. **날짜/시간 선택** → 7일 이내, 1시간 단위
5. **확인 및 결제** → 예약 정보 확인 후 Toss Payments로 결제

#### 예약 상태
| 상태 | 설명 |
|------|------|
| PENDING | 대기중 (결제 전) |
| CONFIRMED | 확정 (결제 완료) |
| COMPLETED | 완료 (시술 완료) |
| CANCELLED | 취소 |

### 5.3 결제 (Toss Payments)

#### 결제 요청
- **Endpoint**: `POST /api/payment`
- **Body**:
  ```json
  {
    "reservationId": "res_xxx",
    "amount": 40000,
    "orderName": "미온헤어 강남점 - 커트"
  }
  ```

#### 결제 확인
- **Endpoint**: `PUT /api/payment`
- **Body**:
  ```json
  {
    "paymentKey": "pay_xxx",
    "orderId": "meeon_xxx",
    "amount": 40000,
    "reservationId": "res_xxx"
  }
  ```

#### 결제 완료 후 처리
1. 예약 상태 → `CONFIRMED`
2. 포인트 적립 (결제 금액의 5%)
3. 쿠폰 사용 시 discount 적용

### 5.4 멤버십

#### 포인트
- 예약 완료 시 결제 금액의 5% 적립
- 1P = ₩1 로 사용 가능

#### 쿠폰
- 사장님이 매장별로発行
- 최소 주문 금액 조건 있음
-是一次性 사용

---

## 6. 사장님 모드

### 6.1 활성화 방법
- 사용자角色的 `OWNER`로 회원가입
- 또는 마이페이지에서 "사장님 모드" 전환

### 6.2 대시보드 기능

| 기능 | 설명 |
|------|------|
| 오늘 예약 | 당일 예약 목록 및 상태 |
| 매출 | 월간 매출 통계 |
| 스케줄 | 스타일리스트별 일정 관리 |
| 고객 | 고객 목록 및 히스토리 |
| 쿠폰 | 쿠폰 생성 및 관리 |

---

## 7. API Reference

### 7.1 인증 API

| Method | Endpoint | 설명 |
|--------|----------|------|
| POST | /api/auth/register | 회원가입 |
| POST | /api/auth/[...nextauth] | 로그인/로그아웃 |

### 7.2 결제 API

| Method | Endpoint | 설명 |
|--------|----------|------|
| POST | /api/payment | 결제 요청 |
| PUT | /api/payment | 결제 확인 |

### 7.3 데이터 API ( 향후 구현)

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | /api/shops | 매장 목록 |
| GET | /api/shops/:id | 매장 상세 |
| GET | /api/reservations | 예약 목록 |
| POST | /api/reservations | 예약 생성 |

---

## 8. 테스트

### 8.1 Toss Payments 테스트

```env
# 테스트용 키 (Toss Developers에서 확인)
TOSS_CLIENT_KEY="test_ck_..."
TOSS_SECRET_KEY="test_sk_..."
```

- 테스트 카드: 1111111111111111 (成功率), 2222222222222222 (失败)
- 테스트金额: 제한 없음

### 8.2 NextAuth 테스트

```bash
# 테스트 계정 생성
# 1. /register 페이지에서 회원가입
# 2. /login 페이지에서 로그인
```

---

## 9. 배포

### 9.1 Vercel 배포 (권장)

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

### 9.2 환경 변수 (Vercel)

Vercel Dashboard → Settings → Environment Variables에 추가:

```
DATABASE_URL
NEXTAUTH_URL
NEXTAUTH_SECRET
TOSS_CLIENT_KEY
TOSS_SECRET_KEY
```

### 9.3 프로덕션 DB

- **Prisma Accelerate** 권장 (연결 풀링)
- 또는 **Supabase** PostgreSQL

---

## 10. Troubleshooting

### 10.1常见 문제

| 문제 | 해결 방법 |
|------|----------|
| Prisma Client 에러 | `npx prisma generate` 다시 실행 |
| DB 연결 실패 | DATABASE_URL 확인 |
| NextAuth 에러 | NEXTAUTH_SECRET 재설정 |
| 결제 실패 | Toss 테스트 키 확인 |

### 10.2 로그 확인

```bash
# 개발 서버 로그
npm run dev

# 프로덕션 로그 (Vercel)
vercel logs
```

---

## 11. 향후 개발

- [ ] 이미지 업로드 (Supabase Storage)
- [ ] 알림 (카카오톡 메시지)
- [ ] 사장님 페이지 (매장/스타일리스트 관리)
- [ ] 리뷰 작성
- [ ] 예약 취소/변경
- [ ] 매출 분석 대시보드
- [ ] 푸시 알림 (PWA)

---

## 12. License

MIT License
