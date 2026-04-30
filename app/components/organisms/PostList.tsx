import Link from "next/link";
import { PostCard } from "../molecules";

const LIMIT = 9;

type Post = {
  id: number;
  title: string;
  body: string;
  tags: string[];
  views: number;
};

type PostsResponse = {
  posts: Post[];
  total: number;
};

async function getPosts(page: number): Promise<PostsResponse> {
  const base = process.env.NEXT_EXTERNAL_DUMMY_URL ?? "https://dummyjson.com";
  const skip = (page - 1) * LIMIT;
  const res = await fetch(`${base}/posts?limit=${LIMIT}&skip=${skip}`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  return { posts: data.posts, total: data.total };
}

type Props = {
  page: number;
};

export default async function PostList({ page }: Props) {
  const { posts, total } = await getPosts(page);
  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="flex flex-col items-center gap-12 px-8 py-16">
      <div className="flex flex-wrap justify-center gap-12">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            id={post.id}
            title={post.title}
            body={post.body}
            tags={post.tags}
            views={post.views}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 px-4">
        <Link
          href={`?page=${page - 1}`}
          aria-disabled={page <= 1}
          className={`px-3 py-2 font-open-sans text-[14px] transition-colors ${
            page <= 1 ? "pointer-events-none text-white/20" : "text-white/60 hover:text-white"
          }`}
        >
          ←
        </Link>

        {(() => {
          const WINDOW = 5;
          const half = Math.floor(WINDOW / 2);
          const start = Math.max(1, Math.min(page - half, totalPages - WINDOW + 1));
          const end = Math.min(totalPages, start + WINDOW - 1);
          return Array.from({ length: end - start + 1 }, (_, i) => start + i).map((p) => (
            <Link
              key={p}
              href={`?page=${p}`}
              className={`w-9 h-9 flex items-center justify-center font-open-sans text-[14px] rounded transition-colors ${
                p === page
                  ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {p}
            </Link>
          ));
        })()}

        <Link
          href={`?page=${page + 1}`}
          aria-disabled={page >= totalPages}
          className={`px-3 py-2 font-open-sans text-[14px] transition-colors ${
            page >= totalPages ? "pointer-events-none text-white/20" : "text-white/60 hover:text-white"
          }`}
        >
          →
        </Link>
      </div>
    </div>
  );
}
