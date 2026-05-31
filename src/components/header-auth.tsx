import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createClient as createServerClient } from "@/lib/supabase/server";
import { LogoutButton } from "@/components/logout-button";

// 서버 컴포넌트: 로그인 상태에 따라 헤더 우측 영역을 그린다.
export async function HeaderAuth() {
  // 키 없으면 그냥 로그인 링크 (작동 안 하지만 자리 유지)
  if (!isSupabaseConfigured) {
    return (
      <Link
        href="/login"
        className="rounded-md bg-white/15 px-3 py-1.5 text-sm font-medium hover:bg-white/25"
      >
        로그인
      </Link>
    );
  }

  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <Link
        href="/login"
        className="rounded-md bg-white/15 px-3 py-1.5 text-sm font-medium hover:bg-white/25"
      >
        로그인
      </Link>
    );
  }

  const name =
    (user.user_metadata?.name as string) ||
    (user.user_metadata?.full_name as string) ||
    user.email?.split("@")[0] ||
    "트레이너";

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-sm font-medium sm:inline">{name}</span>
      <LogoutButton />
    </div>
  );
}
