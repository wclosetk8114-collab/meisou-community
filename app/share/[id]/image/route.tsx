import { ImageResponse } from "next/og";
import { isId, shareData } from "@/lib/share";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GOLD = "#e2c98c";

async function font(family: string, weight: number, text: string) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("font not found");
  return (await fetch(url)).arrayBuffer();
}

const stars = Array.from({ length: 110 }, (_, i) => {
  const r = (n: number) => { const x = Math.sin(i * 7919 + n * 104729) * 10000; return x - Math.floor(x); };
  return { x: Math.floor(r(1) * 1200), y: Math.floor(r(2) * 630), s: r(3) > 0.85 ? 3 : r(3) > 0.5 ? 2 : 1, o: 0.3 + r(4) * 0.6 };
});

/** ?sq=1 で正方形（インスタ用 1080x1080）、ふだんは 1200x630 */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isId(id)) return new Response("not found", { status: 404 });
  const d = await shareData(id);
  if (!d) return new Response("not found", { status: 404 });
  const sq = new URL(req.url).searchParams.get("sq") === "1";
  const W = sq ? 1080 : 1200, H = sq ? 1080 : 630;

  const big = d.streak > 0 ? `${d.streak}` : `${d.totalDays}`;
  const bigLabel = d.streak > 0 ? "日連続" : "日";
  const text = `くう（KUU）KUU瞑想した連続日合計分竜は育ちましたいまの姿毎日、静けさにもどる。${d.who}${d.stage}${d.name}0123456789・「」`;
  const [serif, sans] = await Promise.all([font("Noto+Serif+JP", 700, text), font("Noto+Sans+JP", 400, text)]);

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", position: "relative", backgroundImage: "linear-gradient(180deg, #0e1430 0%, #262c62 60%, #5c5696 100%)", fontFamily: "Sans", color: "#f7f4ec" }}>
        {stars.map((s, i) => (
          <div key={i} style={{ position: "absolute", left: Math.floor(s.x * W / 1200), top: Math.floor(s.y * H / 630), width: s.s, height: s.s, borderRadius: s.s, background: `rgba(255,250,235,${s.o.toFixed(2)})`, display: "flex" }} />
        ))}
        <div style={{ position: "absolute", left: 40, top: 40, right: 40, bottom: 40, border: "1.5px solid rgba(226,201,140,0.5)", borderRadius: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40 }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: GOLD, display: "flex" }}>くう（KUU）</div>
          <div style={{ display: "flex", alignItems: "flex-end", marginTop: sq ? 60 : 26 }}>
            <div style={{ fontFamily: "Serif", fontSize: sq ? 220 : 150, lineHeight: 1, color: GOLD, display: "flex" }}>{big}</div>
            <div style={{ fontFamily: "Serif", fontSize: sq ? 60 : 46, marginLeft: 12, marginBottom: sq ? 26 : 18, display: "flex" }}>{bigLabel}</div>
          </div>
          <div style={{ fontSize: sq ? 34 : 28, marginTop: 14, color: "#dcd6eb", display: "flex" }}>{`瞑想した日 合計${d.totalDays}日・${d.totalMin}分`}</div>
          <div style={{ width: 120, height: 1.5, background: "rgba(226,201,140,0.6)", marginTop: sq ? 50 : 28, display: "flex" }} />
          <div style={{ fontFamily: "Serif", fontSize: sq ? 50 : 40, marginTop: sq ? 50 : 26, display: "flex" }}>{`${d.who}は「${d.stage}」`}</div>
          <div style={{ fontSize: sq ? 30 : 24, marginTop: 12, color: "#dcd6eb", display: "flex" }}>{`${d.name}さんの竜は、瞑想するほど育ちます`}</div>
          <div style={{ fontSize: sq ? 26 : 20, marginTop: sq ? 70 : 30, color: GOLD, display: "flex" }}>毎日、静けさにもどる。</div>
        </div>
      </div>
    ),
    { width: W, height: H, fonts: [{ name: "Serif", data: serif, weight: 700 }, { name: "Sans", data: sans, weight: 400 }], headers: { "Cache-Control": "public, max-age=600" } },
  );
}
