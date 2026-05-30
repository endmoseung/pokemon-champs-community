import Image from "next/image";
import Link from "next/link";
import { ChevronUp, ChevronDown, Minus } from "lucide-react";
import { TypeChip } from "@/components/type-chip";
import { artworkUrl } from "@/lib/pokeapi";
import { MOCK_META, TIER_STYLE, type MetaEntry } from "@/lib/mock/meta";

export const metadata = { title: "메타·랭킹 — 포챔K" };

function RankDelta({ rank, prev }: { rank: number; prev: number }) {
  const diff = prev - rank;
  if (diff === 0)
    return (
      <span className="flex items-center text-xs text-muted-foreground">
        <Minus className="size-3" />
      </span>
    );
  const up = diff > 0;
  return (
    <span
      className={`flex items-center text-xs font-semibold ${up ? "text-type-grass" : "text-type-fighting"}`}
    >
      {up ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" />}
      {Math.abs(diff)}
    </span>
  );
}

function MetaRow({ entry }: { entry: MetaEntry }) {
  return (
    <Link
      href={`/pokedex/${entry.id}`}
      className="grid grid-cols-[2.5rem_3rem_1fr_5rem_3rem] items-center gap-3 border-b px-3 py-2.5 transition last:border-0 hover:bg-muted/40 sm:grid-cols-[2.5rem_3rem_1fr_7rem_8rem_3rem]"
    >
      {/* 순위 + 변동 */}
      <div className="flex flex-col items-center">
        <span className="text-base font-black tabular-nums">{entry.rank}</span>
        <RankDelta rank={entry.rank} prev={entry.prevRank} />
      </div>

      {/* 이미지 */}
      <div className="relative size-11">
        <Image
          src={artworkUrl(entry.id)}
          alt={entry.name}
          fill
          sizes="44px"
          className="object-contain"
          unoptimized
        />
      </div>

      {/* 이름 + 타입 */}
      <div className="min-w-0">
        <p className="truncate font-bold">{entry.name}</p>
        <div className="mt-0.5 flex gap-1">
          {entry.types.map((t) => (
            <TypeChip key={t} type={t} size="sm" />
          ))}
        </div>
      </div>

      {/* 사용률 바 */}
      <div className="hidden sm:block">
        <div className="mb-1 text-xs font-semibold tabular-nums">
          {entry.usage}%
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${entry.usage}%` }}
          />
        </div>
      </div>

      {/* 주요 정보 (데스크톱) */}
      <div className="hidden flex-col text-xs text-muted-foreground sm:flex">
        <span className="truncate">기술 · {entry.topMove}</span>
        <span className="truncate">테라 · {entry.topTera}</span>
      </div>

      {/* 모바일 사용률 */}
      <div className="text-right text-xs font-semibold tabular-nums sm:hidden">
        {entry.usage}%
      </div>

      {/* 티어 */}
      <div className="flex justify-center">
        <span
          className={`grid size-7 place-items-center rounded-md text-sm font-black ${TIER_STYLE[entry.tier]}`}
        >
          {entry.tier}
        </span>
      </div>
    </Link>
  );
}

export default function MetaPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-4">
        <h1 className="text-2xl font-black">메타 · 랭킹</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          이번 시즌 사용률 순위 · 티어. 클릭하면 도감으로.
        </p>
      </header>

      {/* TODO(data): mock → 실제 VGC 통계 API */}
      <div className="mb-2 flex items-center justify-between">
        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          레귤레이션 G · 샘플 데이터
        </span>
        <span className="text-xs text-muted-foreground">상위 10</span>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        {MOCK_META.map((e) => (
          <MetaRow key={e.rank} entry={e} />
        ))}
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        * 실제 메타 데이터 연동 예정 (Smogon/VGC 통계)
      </p>
    </div>
  );
}
