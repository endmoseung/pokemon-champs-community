import Link from "next/link";
import { BookOpen, BarChart3, MessagesSquare, Sparkles } from "lucide-react";

const FEATURES = [
  { href: "/pokedex", label: "도감", desc: "포켓몬 정보·타입·종족값", icon: BookOpen, ready: true },
  { href: "/meta", label: "메타·랭킹", desc: "사용률·티어 통계", icon: BarChart3, ready: false },
  { href: "/board", label: "게시판", desc: "공략·자유 글과 댓글", icon: MessagesSquare, ready: false },
  { href: "/team", label: "AI 팀 진단", desc: "내 팀 약점·보완 추천", icon: Sparkles, ready: false },
];

export default function Home() {
  return (
    <div>
      {/* 히어로 — 네이비 그라데이션 + 골드 물결 (TCGP 톤) */}
      <section className="mb-8 overflow-hidden rounded-3xl shadow-[0_10px_40px_-12px_rgba(30,58,138,0.45)]">
        <div className="bg-gradient-to-br from-brand-navy to-brand-navy-dark px-8 py-12 text-center text-white">
          <span className="mb-3 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold">
            포켓몬 챔피언스 · 한국 커뮤니티
          </span>
          <h1 className="text-3xl font-black sm:text-4xl">
            트레이너들의 아지트, <span className="text-gold">포챔K</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            도감·메타·랭킹부터 공략 게시판, AI 팀 약점 진단까지 한곳에서.
          </p>
          <Link
            href="/pokedex"
            className="mt-6 inline-block rounded-full bg-gold px-6 py-3 font-bold text-brand-navy-dark shadow-lg transition hover:bg-gold-dark"
          >
            도감 둘러보기 →
          </Link>
        </div>
        <div className="gold-wave" />
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ href, label, desc, icon: Icon, ready }) => (
          <Link
            key={href}
            href={href}
            className="tcg-card group relative p-5 transition hover:-translate-y-1 hover:shadow-[0_12px_28px_-10px_rgba(30,58,138,0.35)]"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
              <Icon className="size-5" />
            </span>
            <h2 className="mt-3 font-bold">{label}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            {!ready && (
              <span className="absolute top-3 right-3 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                준비 중
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
