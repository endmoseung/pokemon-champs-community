import Link from "next/link";
import { Input } from "@/components/ui/input";

// 포켓볼 빨강 헤더 — 모던 게임틱 포인트 컬러
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-primary text-primary-foreground shadow-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2">
          {/* 포켓볼 모티브 아이콘 (로고의 아이콘만 텍스트와 분리) */}
          <span className="grid size-7 place-items-center rounded-full border-2 border-white bg-white">
            <span className="block size-2.5 rounded-full bg-primary ring-2 ring-white" />
          </span>
          <span className="flex items-baseline gap-1.5 leading-none">
            <span className="text-xl font-extrabold tracking-tight">포챔K</span>
            <span className="hidden text-[11px] font-medium tracking-wide text-primary-foreground/70 sm:inline">
              PKMN Champions Meta
            </span>
          </span>
        </Link>

        <div className="ml-auto hidden w-full max-w-xs sm:block">
          <Input
            placeholder="포켓몬 검색…"
            className="h-9 border-white/30 bg-white/15 text-white placeholder:text-white/70"
          />
        </div>

        <Link
          href="/login"
          className="rounded-md bg-white/15 px-3 py-1.5 text-sm font-medium hover:bg-white/25"
        >
          로그인
        </Link>
      </div>
    </header>
  );
}
