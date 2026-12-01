import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { SITE } from "@/lib/site";

export const metadata = { title: "LINEとつながりました｜くう（KUU）", robots: { index: false } };

export default function LineLinkDone() {
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "48px 16px", textAlign: "center" }}>
        <div className="card">
          <p className="en">CONNECTED</p>
          <h1 style={{ fontSize: 26 }}>LINEとつながりました</h1>
          <p className="muted">LINEにお知らせを送りました。これからは「瞑想した」と送るだけで記録できます。</p>
          <div className="row" style={{ justifyContent: "center", gap: 12, marginTop: 18 }}>
            <a href={SITE.line} target="_blank" rel="noreferrer" className="btn" style={{ background: "#06c755", borderColor: "#06c755" }}>LINEにもどる</a>
            <Link href="/app/meditate" className="btn ghost noarrow">今日の瞑想へ</Link>
          </div>
        </div>
      </main>
    </>
  );
}
