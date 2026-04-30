const STORAGE_KEY = "plausible_sent";

function getSent(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function markSent(key: string): void {
  const sent = getSent();
  sent.add(key);
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...sent]));
}

export function hasSent(key: string): boolean {
  return getSent().has(key);
}

export function trackOnce(goal: string, props?: Record<string, string | number | boolean>): void {
  const key = props ? `${goal}:${JSON.stringify(props)}` : goal;
  if (hasSent(key)) return;

  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "";
  fetch(`${base}/api/analytics`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal, props, url: window.location.href }),
  }).catch(() => {});

  markSent(key);
}
