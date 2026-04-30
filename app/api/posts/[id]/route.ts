import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const base = process.env.NEXT_EXTERNAL_DUMMY_URL ?? "https://dummyjson.com";
  const res = await fetch(`${base}/posts/${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(await res.json());
}
