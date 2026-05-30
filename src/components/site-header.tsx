import Link from "next/link";
import { Input } from "@/components/ui/input";

// TCG Pocket 네이비 헤더 + 골드 하단 라인
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-primary text-primary-foreground shadow-md">
      {/* 골드 하단 액센트 라인 (TCGP 시그니처) */}
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-gold-dark via-gold to-gold-dark" />
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2">
          {/* 포켓볼 모티브 아이콘 — 골드 테두리 */}
          <span className="grid size-7 place-items-center rounded-full border-2 border-gold bg-white">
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
