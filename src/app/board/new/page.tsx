import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "글쓰기 — 포챔K" };

// TODO(supabase+auth): 폼 제출 → posts insert. 로그인 사용자만 접근.
export default function NewPostPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/board"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> 게시판
      </Link>

      <h1 className="mb-5 text-2xl font-black">글쓰기</h1>

      <form className="space-y-4 rounded-2xl border bg-card p-6">
        {/* 카테고리 */}
        <div className="flex gap-2">
          {["자유", "공략", "질문"].map((c, i) => (
            <button
              key={c}
              type="button"
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                i === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <input
          placeholder="제목을 입력하세요"
          className="h-11 w-full rounded-lg border bg-background px-3 text-base font-medium outline-none focus:border-primary"
        />
        <textarea
          rows={10}
          placeholder="내용을 입력하세요"
          className="w-full resize-y rounded-lg border bg-background px-3 py-2.5 text-sm leading-relaxed outline-none focus:border-primary"
        />

        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            * 실제 저장은 로그인·DB 연동 후 활성화돼요.
          </p>
          <button
            type="button"
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            등록하기
          </button>
        </div>
      </form>
    </div>
  );
}
