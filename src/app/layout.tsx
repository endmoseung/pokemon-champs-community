import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteSidebar } from "@/components/site-sidebar";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "포챔K — 포켓몬 챔피언스 한국 데이터·커뮤니티",
  description:
    "포챔K(PKMN Champions Meta). 포켓몬 챔피언스 도감·메타·랭킹부터 공략 게시판, AI 팀 약점 진단까지. 한국 트레이너의 아지트.",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SiteHeader />
        {/* 사이드바는 뷰포트 왼쪽에 붙고 항상 풀하이트, 본문만 중앙 정렬 */}
        <div className="flex">
          <SiteSidebar />
          <div className="min-w-0 flex-1">
            <main className="mx-auto w-full max-w-6xl px-4 py-6">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
