// AI 팀 진단용 목 팀 (메타 상위 조합 가정).
// TODO(feature): 사용자가 직접 6마리 선택하는 팀빌더로 교체.
export interface TeamMember {
  id: number;
  name: string;
  types: string[];
}

export const MOCK_TEAM: TeamMember[] = [
  { id: 1000, name: "Gholdengo", types: ["steel", "ghost"] },
  { id: 987, name: "Flutter Mane", types: ["ghost", "fairy"] },
  { id: 992, name: "Iron Hands", types: ["fighting", "electric"] },
  { id: 1017, name: "Ogerpon", types: ["grass"] },
  { id: 130, name: "Gyarados", types: ["water", "flying"] },
  { id: 145, name: "Zapdos", types: ["electric", "flying"] },
];

// TODO(gemini): 실제 LLM 호출로 교체. 지금은 약점 분석 결과를 받아 목 코멘트 생성.
export function mockAiComment(topWeakness: string): string {
  return `현재 팀은 전체적으로 균형이 잡혀 있지만, ${topWeakness} 타입 공격에 다수가 약점을 보입니다. ` +
    `상대가 ${topWeakness} 어태커를 채용하면 한 번에 둘 이상이 위험해질 수 있어요. ` +
    `${topWeakness}를 반감하거나 무효화하는 포켓몬을 한 자리 넣어 보완하는 걸 추천합니다. ` +
    `(※ 실제 AI 진단은 메타 데이터 연동 후 활성화됩니다.)`;
}
