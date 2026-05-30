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
    // 사이드바 전체를 화면에 고정(sticky): 스크롤해도 메뉴가 항상 보이고
    // 높이는 항상 헤더 아래~화면 바닥까지. 메뉴가 길면 자체 스크롤.
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-52 shrink-0 overflow-y-auto border-r border-primary/10 bg-white/70 md:block">
      <nav className="flex flex-col gap-1 p-3">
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
