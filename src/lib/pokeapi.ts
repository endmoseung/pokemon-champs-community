// PokeAPI 데이터 레이어 — 도감 목록 + 상세
// 이미지는 official-artwork CDN URL을 id로 직접 구성(추가 요청 없이).
// 주의(IP): 포켓몬 이미지는 직접 호스팅하지 않고 PokeAPI/PokemonAPI CDN을 링크로만 사용.

const BASE = "https://pokeapi.co/api/v2";

// 공식 아트워크 이미지 URL (id 기반, 추가 fetch 불필요)
export function artworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export interface PokemonListItem {
  id: number;
  name: string;
  types: string[];
  total: number; // 종족값 합계 (정렬용)
}

// 세대별 도감 번호 범위
export const GENERATIONS = [
  { gen: 1, label: "1세대", start: 1, end: 151 },
  { gen: 2, label: "2세대", start: 152, end: 251 },
  { gen: 3, label: "3세대", start: 252, end: 386 },
  { gen: 4, label: "4세대", start: 387, end: 493 },
  { gen: 5, label: "5세대", start: 494, end: 649 },
  { gen: 6, label: "6세대", start: 650, end: 721 },
  { gen: 7, label: "7세대", start: 722, end: 809 },
  { gen: 8, label: "8세대", start: 810, end: 905 },
  { gen: 9, label: "9세대", start: 906, end: 1025 },
] as const;

export interface PokemonDetail extends PokemonListItem {
  height: number; // decimetre
  weight: number; // hectogram
  stats: { name: string; base: number }[];
}

interface RawPokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
}

// 한 마리 상세
export async function getPokemon(idOrName: string | number): Promise<PokemonDetail | null> {
  const res = await fetch(`${BASE}/pokemon/${idOrName}`, {
    next: { revalidate: 60 * 60 * 24 }, // 도감 데이터는 거의 안 변함 → 24h 캐시
  });
  if (!res.ok) return null;
  const d: RawPokemon = await res.json();
  return {
    id: d.id,
    name: d.name,
    types: d.types.map((t) => t.type.name),
    total: d.stats.reduce((sum, s) => sum + s.base_stat, 0),
    height: d.height,
    weight: d.weight,
    stats: d.stats.map((s) => ({ name: s.stat.name, base: s.base_stat })),
  };
}

// 목록 — 페이지 단위. 각 항목의 타입을 얻으려면 개별 fetch가 필요하므로
// 1세대(151마리)처럼 범위를 정해 병렬로 가져온다.
export async function getPokemonRange(
  start: number,
  end: number,
): Promise<PokemonListItem[]> {
  const ids = Array.from({ length: end - start + 1 }, (_, i) => start + i);
  const results = await Promise.all(
    ids.map(async (id) => {
      const res = await fetch(`${BASE}/pokemon/${id}`, {
        next: { revalidate: 60 * 60 * 24 },
      });
      if (!res.ok) return null;
      const d: RawPokemon = await res.json();
      return {
        id: d.id,
        name: d.name,
        types: d.types.map((t) => t.type.name),
        total: d.stats.reduce((sum, s) => sum + s.base_stat, 0),
      } satisfies PokemonListItem;
    }),
  );
  return results.filter((r): r is PokemonListItem => r !== null);
}

// 스탯 영문 → 한글
export const STAT_LABEL_KO: Record<string, string> = {
  hp: "HP",
  attack: "공격",
  defense: "방어",
  "special-attack": "특공",
  "special-defense": "특방",
  speed: "스피드",
};
