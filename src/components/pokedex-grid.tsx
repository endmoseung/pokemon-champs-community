"use client";

import { useMemo, useState } from "react";
import { PokemonCard } from "@/components/pokemon-card";
import { TypeChip } from "@/components/type-chip";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { POKEMON_TYPES, TYPE_LABEL_KO } from "@/lib/pokemon-types";
import type { PokemonListItem } from "@/lib/pokeapi";

// 도감 그리드 + 검색 + 타입 필터 (클라이언트 인터랙션)
export function PokedexGrid({ pokemons }: { pokemons: PokemonListItem[] }) {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pokemons.filter((p) => {
      const matchQuery =
        !q || p.name.toLowerCase().includes(q) || String(p.id) === q;
      const matchType = !activeType || p.types.includes(activeType);
      return matchQuery && matchType;
    });
  }, [pokemons, query, activeType]);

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

      {/* 결과 수 */}
      <p className="mb-3 text-sm text-muted-foreground">
        {filtered.length}마리
      </p>

      {/* 그리드 */}
      {filtered.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          조건에 맞는 포켓몬이 없어요.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((p) => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
        </div>
      )}
    </div>
  );
}
