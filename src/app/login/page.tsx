import Link from "next/link";

export const metadata = { title: "로그인 — 포챔K" };

// TODO(supabase-auth): 소셜 버튼 → supabase.auth.signInWithOAuth({ provider }).
// 실제 인증 연동 전까지는 UI만.
const PROVIDERS = [
  { id: "google", label: "Google로 계속하기", bg: "bg-white text-foreground border" },
  { id: "discord", label: "Discord로 계속하기", bg: "bg-[#5865F2] text-white" },
  { id: "apple", label: "Apple로 계속하기", bg: "bg-black text-white" },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <div className="tcg-card w-full max-w-sm p-8 text-center">
        {/* 포켓볼 아이콘 */}
        <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full border-4 border-gold bg-primary">
          <span className="block size-4 rounded-full bg-white ring-4 ring-primary" />
        </div>

        <h1 className="text-xl font-black">포챔K 시작하기</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          소셜 계정으로 간편하게 로그인하세요.
        </p>

        <div className="mt-6 space-y-2.5">
          {PROVIDERS.map((p) => (
            <button
              key={p.id}
              className={`flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold transition hover:opacity-90 ${p.bg}`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          * 실제 로그인은 인증 연동 후 활성화됩니다.
        </p>

        <Link
          href="/"
          className="mt-4 inline-block text-xs text-primary hover:underline"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
