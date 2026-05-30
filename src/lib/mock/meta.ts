// 메타·랭킹 목데이터 (VGC 사용률 가정).
// TODO(data): pkmn/smogon 또는 VGC 통계 API로 교체.
//   - 사용률(usage), 순위 변동(rank change), 주요 기술/도구/테라타입

export type Tier = "S" | "A" | "B" | "C";

export interface MetaEntry {
  rank: number;
  prevRank: number; // 직전 시즌 순위 (변동 표시용)
  id: number; // PokeAPI id (이미지/링크용)
  name: string;
  types: string[];
  usage: number; // 채용률 %
  tier: Tier;
  topMove: string;
  topTera: string;
}

export const TIER_STYLE: Record<Tier, string> = {
  S: "bg-type-fighting text-white",
  A: "bg-type-fire text-white",
  B: "bg-type-electric text-black",
  C: "bg-muted text-muted-foreground",
};

export const MOCK_META: MetaEntry[] = [
  { rank: 1, prevRank: 2, id: 1000, name: "Gholdengo", types: ["steel", "ghost"], usage: 48.2, tier: "S", topMove: "메이크업폭탄", topTera: "비행" },
  { rank: 2, prevRank: 1, id: 987, name: "Flutter Mane", types: ["ghost", "fairy"], usage: 45.7, tier: "S", topMove: "문포스", topTera: "페어리" },
  { rank: 3, prevRank: 3, id: 992, name: "Iron Hands", types: ["fighting", "electric"], usage: 41.3, tier: "S", topMove: "와일드볼트", topTera: "비행" },
  { rank: 4, prevRank: 6, id: 1007, name: "Koraidon", types: ["fighting", "dragon"], usage: 33.9, tier: "A", topMove: "플레어드라이브", topTera: "불꽃" },
  { rank: 5, prevRank: 4, id: 1024, name: "Terapagos", types: ["normal"], usage: 31.5, tier: "A", topMove: "테라크러스터", topTera: "스텔라" },
  { rank: 6, prevRank: 9, id: 1017, name: "Ogerpon", types: ["grass"], usage: 28.8, tier: "A", topMove: "덩굴채찍", topTera: "풀" },
  { rank: 7, prevRank: 5, id: 1009, name: "Chien-Pao", types: ["dark", "ice"], usage: 24.1, tier: "B", topMove: "고드름침", topTera: "고스트" },
  { rank: 8, prevRank: 8, id: 130, name: "Gyarados", types: ["water", "flying"], usage: 19.6, tier: "B", topMove: "폭포오르기", topTera: "비행" },
  { rank: 9, prevRank: 12, id: 1000, name: "Amoonguss", types: ["grass", "poison"], usage: 17.2, tier: "B", topMove: "버섯포자", topTera: "물" },
  { rank: 10, prevRank: 7, id: 145, name: "Zapdos", types: ["electric", "flying"], usage: 14.5, tier: "C", topMove: "10만볼트", topTera: "비행" },
];
