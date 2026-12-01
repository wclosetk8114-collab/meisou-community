import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicHeader from "@/components/PublicHeader";
import { isId, shareData } from "@/lib/share";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const d = isId(id) ? await shareData(id) : null;
  if (!d) return { title: SITE.name };
  const title = `${d.name}さんは瞑想${d.streak > 0 ? `${d.streak}日連続` : `${d.totalDays}日`}｜くう（KUU）`;
  const description = `${d.who}は「${d.stage}」に育ちました。毎日、瞑想で静けさにもどる。くう（KUU）で一緒に瞑想しませんか。`;
  const image = `${SITE.url}/share/${id}/image`;
  return {
    title, description, robots: { index: false },
    openGraph: { title, description, images: [{ url: image, width: 1200, height: 630 }], url: `${SITE.url}/share/${id}` },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function SharePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isId(id)) notFound();
  const d = await shareData(id);
  if (!d) notFound();
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "36px 16px", textAlign: "center" }}>
        <img src={`/share/${id}/image`} alt="瞑想の記録" style={{ width: "100%", borderRadius: 16 }} />
        <h1 style={{ fontSize: 24, marginTop: 24 }}>{d.name}さんは、毎日の瞑想を続けています</h1>
        <p className="muted">{d.stageText}</p>
        <p style={{ marginTop: 24 }}>くう（KUU）は、毎日の瞑想で静けさにもどる、瞑想と思想のコミュニティです。<br />瞑想するほど、あなたの竜も育ちます。</p>
        <div className="row" style={{ justifyContent: "center", gap: 12, marginTop: 18 }}>
          <a href="/try" className="btn gold">登録なしで瞑想してみる</a>
          <a href={SITE.url} className="btn ghost noarrow">くう（KUU）について</a>
        </div>
      </main>
    </>
  );
}
