import Image from "next/image";
import { Sparkles, AlertTriangle, ShieldCheck, Plus } from "lucide-react";
import { TypeChip } from "@/components/type-chip";
import { artworkUrl } from "@/lib/pokeapi";
import { TYPE_LABEL_KO } from "@/lib/pokemon-types";
import { MOCK_TEAM, mockAiComment } from "@/lib/mock/team";
import { analyzeTeam } from "@/lib/type-effectiveness";

export const metadata = { title: "AI 팀 진단 — 포챔K" };

export default function TeamPage() {
  const team = MOCK_TEAM;
  const analysis = analyzeTeam(team);

  // 약점(2배 받는 멤버 수) 많은 순
  const weaknesses = [...analysis]
    .filter((a) => a.weakCount > 0)
    .sort((a, b) => b.weakCount - a.weakCount);
  const topWeakness = weaknesses[0]
    ? TYPE_LABEL_KO[weaknesses[0].type]
    : "없음";

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-5">
        <h1 className="flex items-center gap-2 text-2xl font-black">
          <Sparkles className="size-6 text-primary" /> AI 팀 약점 진단
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          6마리 팀의 타입 약점을 분석하고 보완점을 추천해요.
        </p>
      </header>

      {/* 팀 슬롯 */}
      <section className="mb-6">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => {
            const m = team[i];
            if (!m)
              return (
                <button
                  key={i}
                  className="flex aspect-square flex-col items-center justify-center rounded-xl border border-dashed text-muted-foreground transition hover:border-primary hover:text-primary"
                >
                  <Plus className="size-5" />
                </button>
              );
            return (
              <div
                key={i}
                className="flex flex-col items-center rounded-xl border bg-card p-2"
              >
                <div className="relative aspect-square w-full">
                  <Image
                    src={artworkUrl(m.id)}
                    alt={m.name}
                    fill
                    sizes="80px"
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <span className="mt-1 line-clamp-1 text-[11px] font-semibold">
                  {m.name}
                </span>
              </div>
            );
          })}
        </div>
        {/* TODO(feature): 슬롯 클릭 → 도감에서 포켓몬 선택 */}
        <p className="mt-2 text-center text-xs text-muted-foreground">
          * 지금은 샘플 팀. 직접 선택 기능 연동 예정.
        </p>
      </section>

      {/* AI 코멘트 카드 */}
      <section className="mb-6 rounded-2xl border bg-primary/5 p-5">
        <div className="mb-2 flex items-center gap-2 font-bold text-primary">
          <Sparkles className="size-4" /> AI 진단
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">
          {mockAiComment(topWeakness)}
        </p>
      </section>

      {/* 약점 분석 */}
      <section>
        <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold">
          <AlertTriangle className="size-4 text-type-fighting" /> 공통 약점
          <span className="text-xs font-normal text-muted-foreground">
            (2배 이상 받는 팀원 수)
          </span>
        </h2>

        {weaknesses.length === 0 ? (
          <p className="rounded-xl border border-dashed py-8 text-center text-sm text-muted-foreground">
            두드러진 공통 약점이 없어요. 균형 잡힌 팀입니다.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {weaknesses.map((w) => (
              <div
                key={w.type}
                className="flex items-center justify-between rounded-xl border bg-card px-3 py-2.5"
              >
                <TypeChip type={w.type} size="sm" />
                <span className="flex items-center gap-1 text-sm font-bold">
                  <span
                    className={
                      w.weakCount >= 3
                        ? "text-type-fighting"
                        : "text-foreground"
                    }
                  >
                    {w.weakCount}
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    마리
                  </span>
                </span>
              </div>
            ))}
          </div>
        )}

        {/* 저항 요약 */}
        <h2 className="mt-6 mb-3 flex items-center gap-1.5 text-sm font-bold">
          <ShieldCheck className="size-4 text-type-grass" /> 잘 막는 타입
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {analysis
            .filter((a) => a.resistCount >= 3)
            .sort((a, b) => b.resistCount - a.resistCount)
            .map((a) => (
              <div
                key={a.type}
                className="flex items-center gap-1.5 rounded-full border bg-card px-2.5 py-1"
              >
                <TypeChip type={a.type} size="sm" />
                <span className="text-xs font-semibold text-muted-foreground">
                  {a.resistCount}
                </span>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
