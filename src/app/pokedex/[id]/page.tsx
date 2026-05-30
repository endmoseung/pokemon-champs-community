import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { TypeChip } from "@/components/type-chip";
import { StatBar } from "@/components/stat-bar";
import { getPokemon, artworkUrl, STAT_LABEL_KO } from "@/lib/pokeapi";

export default async function PokemonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pokemon = await getPokemon(id);
  if (!pokemon) notFound();

  const num = `#${String(pokemon.id).padStart(3, "0")}`;
  const total = pokemon.stats.reduce((sum, s) => sum + s.base, 0);

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/pokedex"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> 도감으로
      </Link>

      <div className="grid gap-6 md:grid-cols-2">
        {/* 이미지 + 워터마크 */}
        <div className="relative grid place-items-center rounded-2xl border bg-card p-6">
          <span className="pointer-events-none absolute top-2 right-3 select-none text-6xl font-black text-muted/50">
            {num}
          </span>
          <div className="relative z-10 aspect-square w-56">
            <Image
              src={artworkUrl(pokemon.id)}
              alt={pokemon.name}
              fill
              sizes="224px"
              className="object-contain"
              unoptimized
            />
          </div>
        </div>

        {/* 정보 */}
        <div>
          <p className="text-sm font-medium text-muted-foreground">{num}</p>
          <h1 className="text-3xl font-black capitalize">{pokemon.name}</h1>

          <div className="mt-3 flex gap-2">
            {pokemon.types.map((t) => (
              <TypeChip key={t} type={t} />
            ))}
          </div>

          <div className="mt-4 flex gap-6 text-sm">
            <div>
              <span className="text-muted-foreground">키 </span>
              <span className="font-semibold">{pokemon.height / 10}m</span>
            </div>
            <div>
              <span className="text-muted-foreground">몸무게 </span>
              <span className="font-semibold">{pokemon.weight / 10}kg</span>
            </div>
          </div>

          {/* 종족값 */}
          <div className="mt-6 space-y-2">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-bold">종족값</h2>
              <span className="text-xs text-muted-foreground">
                합계 <span className="font-bold text-foreground">{total}</span>
              </span>
            </div>
            {pokemon.stats.map((s) => (
              <StatBar
                key={s.name}
                label={STAT_LABEL_KO[s.name] ?? s.name}
                value={s.base}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
