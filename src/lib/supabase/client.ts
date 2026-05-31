import { createBrowserClient } from "@supabase/ssr";

// 환경변수가 설정됐는지 (키 없으면 인증 기능을 숨김 처리)
export const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// 브라우저(클라이언트 컴포넌트)용 Supabase 클라이언트
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
