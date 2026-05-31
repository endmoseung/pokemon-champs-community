"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      className="rounded-md bg-white/15 px-3 py-1.5 text-sm font-medium hover:bg-white/25"
    >
      로그아웃
    </button>
  );
}
