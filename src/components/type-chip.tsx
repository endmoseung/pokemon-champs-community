import { cn } from "@/lib/utils";
import {
  TYPE_BG_CLASS,
  TYPE_LABEL_KO,
  isPokemonType,
} from "@/lib/pokemon-types";

interface TypeChipProps {
  type: string;
  size?: "sm" | "md";
  className?: string;
}

// 포켓몬 타입 칩 — 타입별 컬러 + 한글 라벨. 게임틱 시각 언어의 핵심.
export function TypeChip({ type, size = "md", className }: TypeChipProps) {
  const key = type.toLowerCase();
  const safe = isPokemonType(key) ? key : null;

  const label = safe ? TYPE_LABEL_KO[safe] : type;
  const bg = safe ? TYPE_BG_CLASS[safe] : "bg-muted";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold text-white shadow-sm",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-xs",
        bg,
        className,
      )}
    >
      {label}
    </span>
  );
}
