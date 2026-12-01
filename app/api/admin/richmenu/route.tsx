import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const W = 1200, H = 810;
const MENU_NAME = "KUU-menu";
const GOLD = "#e2c98c";

const cells = [
  { t: "今日の瞑想", s: "タイマーで瞑想する", icon: "timer", action: { type: "uri", uri: `${SITE.url}/app/meditate` } },
  { t: "瞑想した", s: "押すだけで記録", icon: "check", action: { type: "message", text: "瞑想した" } },
  { t: "記録を見る", s: "続いた日数・竜", icon: "cal", action: { type: "message", text: "記録" } },
  { t: "質問する", s: "つっちーAIが答える", icon: "q", action: { type: "message", text: "質問" } },
  { t: "メディア", s: "瞑想と思想の記事", icon: "book", action: { type: "uri", uri: `${SITE.url}/media` } },
  { t: "くうについて", s: "はじめての方へ", icon: "star", action: { type: "uri", uri: SITE.url } },
];

// 決まった位置の星（毎回同じ絵になるように）
const stars = Array.from({ length: 140 }, (_, i) => {
  const r = (n: number) => { const x = Math.sin(i * 9301 + n * 49297) * 233280; return x - Math.floor(x); };
  return { x: Math.floor(r(1) * W), y: Math.floor(r(2) * H), s: r(3) > 0.85 ? 3 : r(3) > 0.5 ? 2 : 1, o: 0.35 + r(4) * 0.6 };
});

function Icon({ kind }: { kind: string }) {
  const p = { fill: "none", stroke: GOLD, strokeWidth: 4.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const box = { width: 96, height: 96, viewBox: "0 0 96 96" };
  if (kind === "timer") return <svg {...box}><circle cx="48" cy="54" r="34" {...p} /><path d="M48 54V34M48 54l16 10M38 12h20" {...p} /></svg>;
  if (kind === "check") return <svg {...box}><circle cx="48" cy="48" r="36" {...p} /><path d="M31 49l12 12 22-24" {...p} strokeWidth={6} /></svg>;
  if (kind === "cal") return <svg {...box}><rect x="12" y="18" width="72" height="66" rx="8" {...p} /><path d="M12 36h72" {...p} /><circle cx="30" cy="52" r="4" fill={GOLD} /><circle cx="48" cy="52" r="4" fill={GOLD} /><circle cx="66" cy="52" r="4" fill={GOLD} /><circle cx="30" cy="68" r="4" fill={GOLD} /><circle cx="48" cy="68" r="4" fill={GOLD} /><circle cx="66" cy="68" r="4" fill={GOLD} /></svg>;
  if (kind === "q") return <svg {...box}><rect x="10" y="16" width="76" height="52" rx="18" {...p} /><path d="M30 68L22 86l22-18" fill={GOLD} stroke="none" /><path d="M40 34a8 8 0 1 1 11 7c-3 1-3 4-3 6" {...p} /><circle cx="48" cy="56" r="3.5" fill={GOLD} /></svg>;
  if (kind === "book") return <svg {...box}><path d="M48 22v60M48 22L12 16v58l36 8M48 22l36-6v58l-36 8" {...p} /></svg>;
  return <svg {...box}><path d="M48 8l7 33 33 7-33 7-7 33-7-33-33-7 33-7z" fill={GOLD} /></svg>;
}

async function font(family: string, weight: number, text: string) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("font not found: " + family);
  return (await fetch(url)).arrayBuffer();
}

async function renderImage() {
  const allText = cells.map((c) => c.t + c.s).join("") + "?・";
  const [serif, sans] = await Promise.all([font("Noto+Serif+JP", 700, allText), font("Noto+Sans+JP", 400, allText)]);
  const cw = W / 3, ch = H / 2;
  const img = new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", position: "relative", backgroundImage: "linear-gradient(180deg, #0e1430 0%, #262c62 58%, #5c5696 100%)" }}>
        <div style={{ position: "absolute", left: 650, top: 380, width: 900, height: 700, borderRadius: 450, background: "rgba(160,130,210,0.18)", display: "flex" }} />
        {stars.map((s, i) => (
          <div key={i} style={{ position: "absolute", left: s.x, top: s.y, width: s.s, height: s.s, borderRadius: s.s, background: `rgba(255,250,235,${s.o.toFixed(2)})`, display: "flex" }} />
        ))}
        {cells.map((c, i) => (
          <div key={c.t} style={{
            position: "absolute", left: (i % 3) * cw + 16, top: Math.floor(i / 3) * ch + 16, width: cw - 32, height: ch - 32,
            borderRadius: 24, border: "1.5px solid rgba(226,201,140,0.45)", background: "rgba(255,255,255,0.07)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          }}>
            <Icon kind={c.icon} />
            <div style={{ marginTop: 22, fontFamily: "Serif", fontSize: 46, color: "#f7f4ec", display: "flex" }}>{c.t}</div>
            <div style={{ marginTop: 10, fontFamily: "Sans", fontSize: 23, color: "#dcd6eb", display: "flex" }}>{c.s}</div>
          </div>
        ))}
      </div>
    ),
    { width: W, height: H, fonts: [{ name: "Serif", data: serif, weight: 700 }, { name: "Sans", data: sans, weight: 400 }] },
  );
  return Buffer.from(await img.arrayBuffer());
}

async function line(path: string, init: RequestInit = {}, data = false) {
  const r = await fetch(`https://${data ? "api-data" : "api"}.line.me/v2/bot${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`, ...(init.headers || {}) },
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`LINE ${path} ${r.status} ${text}`);
  return text ? JSON.parse(text) : {};
}

/** GET /api/admin/richmenu?key=...（&preview=1 で画像だけ見る） */
export async function GET(req: Request) {
  const u = new URL(req.url);
  if (!process.env.RICHMENU_KEY || u.searchParams.get("key") !== process.env.RICHMENU_KEY) return new Response("forbidden", { status: 403 });
  const png = await renderImage();
  if (u.searchParams.get("preview")) return new Response(png, { headers: { "Content-Type": "image/png" } });
  if (!process.env.LINE_CHANNEL_ACCESS_TOKEN) return Response.json({ error: "LINE not configured" }, { status: 500 });

  try {
    // 前に作ったくうのメニューを消す
    const list = await line("/richmenu/list");
    for (const m of list.richmenus || []) if (m.name === MENU_NAME) await line(`/richmenu/${m.richMenuId}`, { method: "DELETE" });

    const cw = Math.floor(W / 3), ch = H / 2;
    const { richMenuId } = await line("/richmenu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        size: { width: W, height: H }, selected: true, name: MENU_NAME, chatBarText: "メニュー",
        areas: cells.map((c, i) => ({
          bounds: { x: (i % 3) * cw, y: Math.floor(i / 3) * ch, width: i % 3 === 2 ? W - 2 * cw : cw, height: ch },
          action: c.action,
        })),
      }),
    });
    await line(`/richmenu/${richMenuId}/content`, { method: "POST", headers: { "Content-Type": "image/png" }, body: new Uint8Array(png) }, true);
    await line(`/user/all/richmenu/${richMenuId}`, { method: "POST" });
    return Response.json({ ok: true, richMenuId, bytes: png.length });
  } catch (e: any) {
    return Response.json({ error: e?.message, bytes: png.length }, { status: 500 });
  }
}
