import { cn } from "@/lib/utils";

// 종족값 바 — 게임틱: 값에 따라 색이 빨강(낮음)→초록(높음)
export function StatBar({ label, value }: { label: string; value: number }) {
  const pct = Math.min(100, (value / 200) * 100); // 200을 만점 기준
  const color =
    value >= 120
      ? "bg-type-grass"
      : value >= 90
        ? "bg-type-electric"
        : value >= 60
          ? "bg-type-fire"
          : "bg-type-fighting";

  return (
    <div className="flex items-center gap-3">
      <span className="w-12 shrink-0 text-xs font-medium text-muted-foreground">
        {label}
      </span>
      <span className="w-8 shrink-0 text-right text-sm font-bold tabular-nums">
        {value}
      </span>
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all", color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
