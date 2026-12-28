import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { SITE } from "@/lib/site";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: `伴走プランのはじめ方｜${SITE.name}`, robots: { index: false } };

export default async function BansouStart() {
  const m = await requireUser();
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "48px 20px 80px" }}>
        <p className="en" style={{ textAlign: "center" }}>Welcome</p>
        <h1 style={{ textAlign: "center", fontSize: "clamp(24px,4vw,32px)" }}>{m.name}さん、ようこそ</h1>
        <p className="muted" style={{ textAlign: "center" }}>登録が終わりました。あとひとつで、伴走がはじまります。</p>

        <div className="card" style={{ marginTop: 24 }}>
          <p className="label"><b>STEP 1</b> 初回オンラインの日程を決める</p>
          <h2 style={{ fontSize: 20 }}>くう公式LINEに「伴走」と送ってください</h2>
          <p className="muted">日程調整の案内がすぐに届きます。都合のいい日時を送ってもらえたら、つっちーから初回の日時とURLをお送りします。</p>
          <a href={SITE.line} target="_blank" rel="noreferrer" className="btn gold" style={{ width: "100%" }}>くう公式LINEをひらく</a>
          <p className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>まだ友だちになっていない方は、友だち追加してから「伴走」と送ってください。</p>
        </div>

        <div className="card flat" style={{ marginTop: 16 }}>
          <p className="label"><b>STEP 2</b> 初回までに、できること</p>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9 }}>
            <li><Link href="/app/meditate">毎日の瞑想</Link>を、5分から記録してみる</li>
            <li><Link href="/app/course">瞑想 動画講座I</Link>の第1回を見ておく</li>
            <li>いまの悩みや、2ヶ月後になっていたい姿をメモしておく</li>
          </ul>
        </div>
        <p style={{ textAlign: "center", marginTop: 24 }}><Link href="/app" className="btn ghost">会員ページへ</Link></p>
      </main>
    </>
  );
}
