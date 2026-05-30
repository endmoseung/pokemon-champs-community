"use client";

import { useEffect, useMemo, useState } from "react";
import { PokemonCard } from "@/components/pokemon-card";
import { TypeChip } from "@/components/type-chip";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { POKEMON_TYPES, TYPE_LABEL_KO } from "@/lib/pokemon-types";
import type { PokemonListItem } from "@/lib/pokeapi";

type SortKey = "number" | "total";
const PAGE_SIZE = 30;

// 도감 그리드 + 검색 + 타입 필터 + 정렬 + 더보기 (클라이언트 인터랙션)
export function PokedexGrid({ pokemons }: { pokemons: PokemonListItem[] }) {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("number");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = pokemons.filter((p) => {
      const matchQuery =
        !q || p.name.toLowerCase().includes(q) || String(p.id) === q;
      const matchType = !activeType || p.types.includes(activeType);
      return matchQuery && matchType;
    });
    return list.sort((a, b) =>
      sort === "total" ? b.total - a.total : a.id - b.id,
    );
  }, [pokemons, query, activeType, sort]);

  // 필터/검색/정렬 바뀌면 더보기 초기화
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, activeType, sort]);

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  return (
    <div>
      {/* 검색 */}
      <div className="mb-4 max-w-sm">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="이름 또는 번호로 검색…"
        />
      </div>

      {/* 타입 필터 칩 */}
      <div className="mb-6 flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveType(null)}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold transition",
            activeType === null
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80",
          )}
        >
          전체
        </button>
        {POKEMON_TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setActiveType(activeType === t ? null : t)}
            className={cn(
              "transition",
              activeType && activeType !== t && "opacity-40",
            )}
            aria-label={TYPE_LABEL_KO[t]}
          >
            <TypeChip type={t} size="sm" />
          </button>
        ))}
      </div>

      {/* 결과 수 + 정렬 */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{filtered.length}마리</p>
        <div className="flex gap-1">
          {(
            [
              { key: "number", label: "도감번호순" },
              { key: "total", label: "종족값순" },
            ] as const
          ).map((s) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-semibold transition",
                sort === s.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* 그리드 */}
      {filtered.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          조건에 맞는 포켓몬이 없어요.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {shown.map((p) => (
              <PokemonCard key={p.id} pokemon={p} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="rounded-full border border-primary/30 bg-card px-6 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
              >
                더 보기 ({filtered.length - visible}마리 남음)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
