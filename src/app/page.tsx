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
      <section className="mb-8 rounded-2xl bg-primary/5 p-8 text-center">
        <h1 className="text-3xl font-black">
          한국 포켓몬 챔피언스 트레이너의 아지트
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
          도감·메타·랭킹부터 공략 게시판, AI 팀 약점 진단까지 한곳에서.
        </p>
        <Link
          href="/pokedex"
          className="mt-5 inline-block rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground hover:opacity-90"
        >
          도감 둘러보기 →
        </Link>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ href, label, desc, icon: Icon, ready }) => (
          <Link
            key={href}
            href={href}
            className="relative rounded-xl border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Icon className="size-6 text-primary" />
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
