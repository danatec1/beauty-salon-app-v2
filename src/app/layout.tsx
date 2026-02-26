import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/SessionProvider";

const notoSans = Noto_Sans_KR({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "미온 - 미장원 예약 앱",
  description: "미용실 예약 및 멤버십 앱",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSans.className} bg-gray-50`}>
        <SessionProvider>
          <div className="max-w-lg mx-auto bg-white min-h-screen shadow-xl">
            {children}
          </div>
        </SessionProvider>
      </body>
    </html>
  );
}
