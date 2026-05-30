import Link from "next/link";
import { MessageSquare, ThumbsUp, PenLine } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getPosts, CATEGORY_LABEL, timeAgo } from "@/lib/mock/board";

export const metadata = { title: "게시판 — 포챔K" };

const CATEGORY_STYLE: Record<string, string> = {
  guide: "bg-type-grass text-white",
  question: "bg-type-water text-white",
  free: "bg-muted text-muted-foreground",
};

// 좌측 accent 바 컬러 (게임틱 생기)
const CATEGORY_ACCENT: Record<string, string> = {
  guide: "bg-type-grass",
  question: "bg-type-water",
  free: "bg-muted-foreground/30",
};

export default function BoardPage() {
  const posts = getPosts();

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-black">게시판</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            공략·질문·자유 글을 나눠요.
          </p>
        </div>
        {/* TODO(auth): 로그인 사용자만 글쓰기 가능하게 */}
        <Link
          href="/board/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          <PenLine className="size-4" /> 글쓰기
        </Link>
      </header>

      <ul className="divide-y rounded-xl border bg-card">
        {posts.map((post) => (
          <li key={post.id} className="relative">
            {/* 좌측 카테고리 accent 바 */}
            <span
              className={`absolute inset-y-0 left-0 w-1 ${CATEGORY_ACCENT[post.category]}`}
            />
            <Link
              href={`/board/${post.id}`}
              className="flex flex-col gap-1.5 py-3.5 pr-4 pl-5 transition hover:bg-muted/50"
            >
              <div className="flex items-center gap-2">
                <Badge
                  className={`${CATEGORY_STYLE[post.category]} border-0`}
                >
                  {CATEGORY_LABEL[post.category]}
                </Badge>
                <span className="line-clamp-1 font-semibold">
                  {post.title}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{post.author}</span>
                <span>·</span>
                <span>{timeAgo(post.createdAt)}</span>
                <span className="ml-auto flex items-center gap-1">
                  <ThumbsUp className="size-3.5" /> {post.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="size-3.5" /> {post.comments.length}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
