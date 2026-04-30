import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner, BottomRules, TrackMount } from "../../../components";

type Post = {
  id: number;
  title: string;
  body: string;
  tags: string[];
  views: number;
  reactions: { likes: number; dislikes: number };
};

type Props = {
  params: Promise<{ id: string }>;
};

async function getPost(id: string): Promise<Post> {
  const base = process.env.NEXT_EXTERNAL_DUMMY_URL ?? "https://dummyjson.com";
  const res = await fetch(`${base}/posts/${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) notFound();
  return res.json();
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);

  return (
    <div className="relative">
      <TrackMount goal="services_article" props={{ article_id: post.id }} />
      <Banner />
      <div className="relative z-2 bg-[#020017] min-h-screen pt-[8rem] pb-0">
        <div className="max-w-[48rem] mx-auto px-8 py-16 flex flex-col gap-8">
          <Link
            href="/pages/articles"
            className="font-open-sans text-[14px] text-white/50 hover:text-white transition-colors w-fit"
          >
            ← Back to articles
          </Link>

          <div className="flex gap-2 flex-wrap">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-open-sans text-[12px] px-2 py-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-grotesque font-medium text-[48px] leading-[52px] text-white">
            {post.title}
          </h1>

          <p className="font-open-sans font-light text-[16px] leading-[28px] text-white/80">
            {post.body}
          </p>

          <div className="flex gap-6 font-open-sans text-[14px] text-white/40">
            <span>{post.views} views</span>
            <span>👍 {post.reactions.likes}</span>
            <span>👎 {post.reactions.dislikes}</span>
          </div>
        </div>

        <BottomRules
          company="my.podcast 2022"
          text="Maquette réalisé par Adveris dans le cadre d'un exercice d'intégration web"
        />
      </div>
    </div>
  );
}
