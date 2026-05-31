import Link from "next/link";
import { LoginButtons } from "@/components/login-buttons";

export const metadata = { title: "로그인 — 포챔K" };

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

        <div className="mt-6">
          <LoginButtons />
        </div>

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
