import { PokedexGrid } from "@/components/pokedex-grid";
import { getPokemonRange } from "@/lib/pokeapi";

export const metadata = {
  title: "도감 — 챔피언스 허브",
};

// 1세대 151마리부터 (MVP). 추후 세대 선택 확장.
export default async function PokedexPage() {
  const pokemons = await getPokemonRange(1, 151);

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-black">포켓몬 도감</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          타입으로 필터하고, 이름·번호로 검색하세요.
        </p>
      </header>
      <PokedexGrid pokemons={pokemons} />
    </div>
  );
}
