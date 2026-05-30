import Image from "next/image";
import Link from "next/link";
import { TypeChip } from "@/components/type-chip";
import { artworkUrl, type PokemonListItem } from "@/lib/pokeapi";

// 도감 카드 — 게임틱: 큰 도감번호 워터마크 + 공식 아트워크 + 타입칩.
export function PokemonCard({ pokemon }: { pokemon: PokemonListItem }) {
  const num = `#${String(pokemon.id).padStart(3, "0")}`;
  return (
    <Link
      href={`/pokedex/${pokemon.id}`}
      className="tcg-card group relative flex flex-col items-center overflow-hidden p-4 transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_-10px_rgba(30,58,138,0.35)]"
    >
      {/* 배경 워터마크 번호 */}
      <span className="pointer-events-none absolute -top-2 right-1 select-none text-5xl font-black text-muted/60">
        {num}
      </span>

      <div className="relative z-10 aspect-square w-28">
        <Image
          src={artworkUrl(pokemon.id)}
          alt={pokemon.name}
          fill
          sizes="112px"
          className="object-contain transition-transform group-hover:scale-110"
          unoptimized
        />
      </div>

      <span className="z-10 mt-1 text-xs font-medium text-muted-foreground">
        {num}
      </span>
      <span className="z-10 text-sm font-bold capitalize">{pokemon.name}</span>

      <div className="z-10 mt-2 flex flex-wrap justify-center gap-1">
        {pokemon.types.map((t) => (
          <TypeChip key={t} type={t} size="sm" />
        ))}
      </div>
    </Link>
  );
}
