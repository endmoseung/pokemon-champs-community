"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, BarChart3, MessagesSquare, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

// 좌측 사이드바 — 단일 길찾기. 데이터/커뮤니티/AI 진단.
const NAV = [
  { href: "/pokedex", label: "도감", icon: BookOpen },
  { href: "/meta", label: "메타·랭킹", icon: BarChart3 },
  { href: "/board", label: "게시판", icon: MessagesSquare },
  { href: "/team", label: "팀 진단", icon: Sparkles },
] as const;

export function SiteSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-52 shrink-0 border-r bg-sidebar md:block">
      <nav className="sticky top-14 flex flex-col gap-1 p-3">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
