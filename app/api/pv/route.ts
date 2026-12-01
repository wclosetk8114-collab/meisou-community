import { NextResponse, type NextRequest } from "next/server";
import { q } from "@/lib/db";

// ページが見られた回数（PV）を記録する
export async function POST(req: NextRequest) {
  try {
    const ua = req.headers.get("user-agent") || "";
    if (/bot|crawl|spider|preview|fetch|headless|lighthouse/i.test(ua)) return new NextResponse(null, { status: 204 });
    const body = await req.json().catch(() => ({}));
    const path = String(body.p || "/").slice(0, 200);
    if (!path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api")) return new NextResponse(null, { status: 204 });
    let ref = "";
    try { const r = new URL(String(body.r || "")); if (!r.host.includes("meisou-community")) ref = r.host; } catch {}
    let vid = req.cookies.get("kuu_vid")?.value || "";
    const isNew = !/^[a-z0-9]{16}$/.test(vid);
    if (isNew) vid = Array.from(crypto.getRandomValues(new Uint8Array(8))).map((b) => b.toString(16).padStart(2, "0")).join("");
    await q("insert into meisou.page_views (path, vid, ref) values ($1,$2,$3)", [path, vid, ref || null]);
    const res = new NextResponse(null, { status: 204 });
    if (isNew) res.cookies.set("kuu_vid", vid, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax", secure: true, httpOnly: true });
    return res;
  } catch {
    return new NextResponse(null, { status: 204 });
  }
}
