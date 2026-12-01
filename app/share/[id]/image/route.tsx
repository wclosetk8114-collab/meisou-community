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
  return { x: r(1), y: r(2), s: r(3) > 0.85 ? 3 : r(3) > 0.5 ? 2 : 1, o: 0.3 + r(4) * 0.6 };
});

/** ?sq=1 で正方形（インスタ用 1080x1080）、ふだんは 1200x630 */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isId(id)) return new Response("not found", { status: 404 });
  const d = await shareData(id);
  if (!d) return new Response("not found", { status: 404 });
  const sq = new URL(req.url).searchParams.get("sq") === "1";
  const W = sq ? 1080 : 1200, H = sq ? 1080 : 630;

  const s = {
    brand: "くう（KUU）",
    big: d.streak > 0 ? `${d.streak}` : `${d.totalDays}`,
    bigLabel: d.streak > 0 ? "日連続" : "日",
    total: `瞑想した日 合計${d.totalDays}日・${d.totalMin}分`,
    dragon: `${d.who}は「${d.stage}」`,
    sub: `${d.name}さんの竜は、瞑想するほど育ちます`,
    foot: "毎日、静けさにもどる。",
  };
  const allText = Object.values(s).join("") + "0123456789";
  const [serif, sans] = await Promise.all([font("Noto+Serif+JP", 700, allText), font("Noto+Sans+JP", 400, allText)]);

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", position: "relative", backgroundImage: "linear-gradient(180deg, #0e1430 0%, #262c62 60%, #5c5696 100%)", fontFamily: "Sans", color: "#f7f4ec" }}>
        {stars.map((st, i) => (
          <div key={i} style={{ position: "absolute", left: Math.floor(st.x * W), top: Math.floor(st.y * H), width: st.s, height: st.s, borderRadius: st.s, background: `rgba(255,250,235,${st.o.toFixed(2)})`, display: "flex" }} />
        ))}
        <div style={{ position: "absolute", left: 40, top: 40, width: W - 80, height: H - 80, border: "1.5px solid rgba(226,201,140,0.5)", borderRadius: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: GOLD, display: "flex" }}>{s.brand}</div>
          <div style={{ display: "flex", alignItems: "flex-end", marginTop: sq ? 60 : 22 }}>
            <div style={{ fontFamily: "Serif", fontSize: sq ? 220 : 140, lineHeight: 1, color: GOLD, display: "flex" }}>{s.big}</div>
            <div style={{ fontFamily: "Serif", fontSize: sq ? 60 : 44, marginLeft: 12, marginBottom: sq ? 26 : 16, display: "flex" }}>{s.bigLabel}</div>
          </div>
          <div style={{ fontSize: sq ? 34 : 26, marginTop: 14, color: "#dcd6eb", display: "flex" }}>{s.total}</div>
          <div style={{ width: 120, height: 2, background: "rgba(226,201,140,0.6)", marginTop: sq ? 50 : 24, display: "flex" }} />
          <div style={{ fontFamily: "Serif", fontSize: sq ? 50 : 38, marginTop: sq ? 50 : 22, display: "flex" }}>{s.dragon}</div>
          <div style={{ fontSize: sq ? 30 : 22, marginTop: 10, color: "#dcd6eb", display: "flex" }}>{s.sub}</div>
          <div style={{ fontSize: sq ? 26 : 20, marginTop: sq ? 70 : 24, color: GOLD, display: "flex" }}>{s.foot}</div>
        </div>
      </div>
    ),
    { width: W, height: H, fonts: [{ name: "Serif", data: serif, weight: 700 }, { name: "Sans", data: sans, weight: 400 }], headers: { "Cache-Control": "public, max-age=600" } },
  );
}
