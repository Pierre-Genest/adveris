import { NextRequest, NextResponse } from "next/server";

const LIMIT = 8;

export async function GET(req: NextRequest) {
  const skip = req.nextUrl.searchParams.get("skip") ?? "0";
  const base = process.env.NEXT_EXTERNAL_DUMMY_URL ?? "https://dummyjson.com";
  const res = await fetch(`${base}/posts?limit=${LIMIT}&skip=${skip}`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  return NextResponse.json({ posts: data.posts, total: data.total });
}
