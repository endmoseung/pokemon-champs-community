import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ThumbsUp, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getPost, CATEGORY_LABEL, timeAgo } from "@/lib/mock/board";

const CATEGORY_STYLE: Record<string, string> = {
  guide: "bg-type-grass text-white",
  question: "bg-type-water text-white",
  free: "bg-muted text-muted-foreground",
};

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getPost(id);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/board"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> 게시판
      </Link>

      {/* 본문 */}
      <article className="rounded-2xl border bg-card p-6">
        <Badge className={`${CATEGORY_STYLE[post.category]} border-0`}>
          {CATEGORY_LABEL[post.category]}
        </Badge>
        <h1 className="mt-3 text-xl font-black leading-snug">{post.title}</h1>

        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{post.author}</span>
          <span>·</span>
          <span>{timeAgo(post.createdAt)}</span>
        </div>

        <p className="mt-5 whitespace-pre-wrap leading-relaxed text-foreground/90">
          {post.content}
        </p>

        {/* 좋아요 (TODO: 실제 토글) */}
        <div className="mt-6 flex justify-center">
          <button className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold text-muted-foreground transition hover:border-primary hover:text-primary">
            <ThumbsUp className="size-4" /> 좋아요 {post.likes}
          </button>
        </div>
      </article>

      {/* 댓글 */}
      <section className="mt-6">
        <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold">
          <MessageSquare className="size-4" /> 댓글 {post.comments.length}
        </h2>

        {post.comments.length === 0 ? (
          <p className="rounded-xl border border-dashed bg-card/50 py-10 text-center text-sm text-muted-foreground">
            첫 댓글을 남겨보세요.
          </p>
        ) : (
          <ul className="space-y-3">
            {post.comments.map((c) => (
              <li key={c.id} className="rounded-xl border bg-card p-4">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold">{c.author}</span>
                  <span className="text-xs text-muted-foreground">
                    {timeAgo(c.createdAt)}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                  {c.content}
                </p>
              </li>
            ))}
          </ul>
        )}

        {/* 댓글 입력 (TODO: 로그인+insert) */}
        <div className="mt-4 flex gap-2">
          <input
            disabled
            placeholder="로그인 후 댓글을 쓸 수 있어요 (연동 예정)"
            className="h-10 flex-1 rounded-lg border bg-muted/40 px-3 text-sm text-muted-foreground"
          />
          <button
            disabled
            className="rounded-lg bg-primary/40 px-4 text-sm font-semibold text-primary-foreground"
          >
            등록
          </button>
        </div>
      </section>
    </div>
  );
}
