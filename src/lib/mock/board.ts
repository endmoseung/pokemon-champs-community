// 게시판 목데이터.
// TODO(supabase): 이 모듈 전체를 Supabase posts/comments 쿼리로 교체.
//   - getPosts() → select from posts
//   - getPost(id) → select single + comments join
//   - 작성/댓글은 RLS 정책(작성자만 수정) 적용 후 insert

export type BoardCategory = "free" | "guide" | "question";

export const CATEGORY_LABEL: Record<BoardCategory, string> = {
  free: "자유",
  guide: "공략",
  question: "질문",
};

export interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string; // ISO
}

export interface Post {
  id: string;
  category: BoardCategory;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  likes: number;
  comments: Comment[];
}

export const MOCK_POSTS: Post[] = [
  {
    id: "1",
    category: "guide",
    title: "레귤레이션 G 플러터마네 채용 가이드 — 띠부띠부 스프레드 정리",
    content:
      "이번 시즌 플러터마네는 특공/스피드 풀투자가 기본입니다. 다만 무쇠손 미러를 의식하면 HP에 약간 투자하는 게 좋아요. 테라타입은 페어리/고스트 선택지가 갈리는데...",
    author: "트레이너_민수",
    createdAt: "2026-05-29T10:20:00Z",
    likes: 42,
    comments: [
      {
        id: "c1",
        author: "VGC초보",
        content: "오 띠부 스프레드 딱 찾던 정보네요 감사합니다!",
        createdAt: "2026-05-29T11:05:00Z",
      },
      {
        id: "c2",
        author: "더블배틀러",
        content: "무쇠손 미러용 HP 투자 수치 좀 더 알려주실 수 있나요?",
        createdAt: "2026-05-29T12:30:00Z",
      },
    ],
  },
  {
    id: "2",
    category: "question",
    title: "챔피언스 입문했는데 스타팅 팀 추천 부탁드려요",
    content:
      "스칼바이는 좀 해봤고 챔피언스는 이번에 처음입니다. 메타 핵심 6마리만 알려주시면 거기서부터 배워보려고요.",
    author: "뉴비_지훈",
    createdAt: "2026-05-30T02:15:00Z",
    likes: 8,
    comments: [
      {
        id: "c3",
        author: "트레이너_민수",
        content: "일단 무쇠손·플러터마네·세비엔느부터 익히세요. 메타 탭 참고!",
        createdAt: "2026-05-30T03:00:00Z",
      },
    ],
  },
  {
    id: "3",
    category: "free",
    title: "오늘 랭크 올리다가 막판에 역전당한 썰 푼다",
    content:
      "마지막 1:1 상황에서 상대 테라 타이밍 읽었는데 손이 떨려서 잘못 눌렀습니다 ㅋㅋㅋ 다들 이런 경험 있죠?",
    author: "랭크중독",
    createdAt: "2026-05-30T05:40:00Z",
    likes: 15,
    comments: [],
  },
];

export function getPosts(): Post[] {
  return [...MOCK_POSTS].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );
}

export function getPost(id: string): Post | undefined {
  return MOCK_POSTS.find((p) => p.id === id);
}

// 상대시간 포맷 (간단)
export function timeAgo(iso: string): string {
  const diff = Date.now() - +new Date(iso);
  const min = Math.floor(diff / 60000);
  if (min < 1) return "방금";
  if (min < 60) return `${min}분 전`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}시간 전`;
  const day = Math.floor(hr / 24);
  return `${day}일 전`;
}
