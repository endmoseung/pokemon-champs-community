// 포켓몬 타입 상성 — 공격 타입이 방어 타입에 주는 배율.
// [공격타입][방어타입] = 0(무효) / 0.5(반감) / 1(보통) / 2(효과굉장).
// 표에 없으면 1배.
import { POKEMON_TYPES, type PokemonType } from "@/lib/pokemon-types";

type Chart = Partial<Record<PokemonType, Partial<Record<PokemonType, number>>>>;

// 공격 타입 기준 (attacker → defender 배율 중 1이 아닌 것만)
const ATTACK: Chart = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  electric: { water: 2, grass: 0.5, electric: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground: { fire: 2, grass: 0.5, electric: 2, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { grass: 2, electric: 0.5, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
};

// 단일 포켓몬(타입 1~2개)이 공격타입 atk에게 받는 배율
function multiplierAgainst(defenderTypes: PokemonType[], atk: PokemonType): number {
  let m = 1;
  for (const def of defenderTypes) {
    m *= ATTACK[atk]?.[def] ?? 1;
  }
  return m;
}

export interface WeaknessSummary {
  type: PokemonType;
  weakCount: number; // 이 공격타입에 2배 이상 받는 팀원 수
  resistCount: number; // 0.5배 이하로 받는 팀원 수
}

// 팀(각 멤버의 타입 배열) → 공격타입별 약점/저항 집계
export function analyzeTeam(
  team: { types: string[] }[],
): WeaknessSummary[] {
  const valid = team.filter((m) => m.types.length > 0);
  return POKEMON_TYPES.map((atk) => {
    let weak = 0;
    let resist = 0;
    for (const member of valid) {
      const m = multiplierAgainst(member.types as PokemonType[], atk);
      if (m >= 2) weak++;
      else if (m <= 0.5) resist++;
    }
    return { type: atk, weakCount: weak, resistCount: resist };
  });
}
