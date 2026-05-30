import Link from "next/link";
import { PokedexGrid } from "@/components/pokedex-grid";
import { getPokemonRange, GENERATIONS } from "@/lib/pokeapi";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "도감 — 포챔K",
};

export default async function PokedexPage({
  searchParams,
}: {
  searchParams: Promise<{ gen?: string }>;
}) {
  const { gen } = await searchParams;
  const genNum = Number(gen) || 1;
  const target =
    GENERATIONS.find((g) => g.gen === genNum) ?? GENERATIONS[0];

  const pokemons = await getPokemonRange(target.start, target.end);

  return (
    <div>
      <header className="mb-5">
        <h1 className="text-2xl font-black">포켓몬 도감</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          세대·타입으로 필터하고, 이름·번호로 검색하세요.
        </p>
      </header>

      {/* 세대 선택 탭 */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {GENERATIONS.map((g) => (
          <Link
            key={g.gen}
            href={`/pokedex?gen=${g.gen}`}
            scroll={false}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-semibold transition",
              g.gen === target.gen
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-card text-muted-foreground hover:bg-muted",
            )}
          >
            {g.label}
          </Link>
        ))}
      </div>

      <PokedexGrid pokemons={pokemons} />
    </div>
  );
}
