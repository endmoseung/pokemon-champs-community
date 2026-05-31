"use client";

import { useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

type Provider = "google" | "discord";

const PROVIDERS: { id: Provider; label: string; bg: string }[] = [
  { id: "google", label: "Google로 계속하기", bg: "bg-white text-foreground border" },
  { id: "discord", label: "Discord로 계속하기", bg: "bg-[#5865F2] text-white" },
];

export function LoginButtons() {
  const [loading, setLoading] = useState<Provider | null>(null);

  async function signIn(provider: Provider) {
    if (!isSupabaseConfigured) return;
    setLoading(provider);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setLoading(null);
      alert(`로그인 오류: ${error.message}`);
    }
    // 성공 시 OAuth 제공자로 리다이렉트됨
  }

  return (
    <div>
      <div className="space-y-2.5">
        {PROVIDERS.map((p) => (
          <button
            key={p.id}
            onClick={() => signIn(p.id)}
            disabled={!isSupabaseConfigured || loading !== null}
            className={`flex h-11 w-full items-center justify-center rounded-xl text-sm font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${p.bg}`}
          >
            {loading === p.id ? "이동 중…" : p.label}
          </button>
        ))}
      </div>

      {!isSupabaseConfigured && (
        <p className="mt-4 rounded-lg bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
          ⚙️ 로그인 연동 준비 중 — Supabase 키 설정 후 활성화됩니다.
        </p>
      )}
    </div>
  );
}
