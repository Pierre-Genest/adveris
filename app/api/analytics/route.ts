import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { goal, props, url } = await req.json();

  const domain = process.env.DOMAIN_PLAUSIBLE;
  if (!domain) return NextResponse.json({ error: "DOMAIN_PLAUSIBLE not set" }, { status: 500 });

  const plausibleBase = process.env.NEXT_EXTERNAL_PLAUSIBLE_URL ?? "https://plausible.io";

  await fetch(`${plausibleBase}/api/event`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": req.headers.get("user-agent") ?? "",
      "X-Forwarded-For": req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "",
    },
    body: JSON.stringify({
      name: goal,
      url,
      domain,
      props,
    }),
  });

  return NextResponse.json({ ok: true });
}
