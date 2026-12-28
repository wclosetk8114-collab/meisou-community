import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { SITE, yen } from "@/lib/site";

export const metadata = {
  title: `伴走プラン｜${SITE.name}`,
  description: `${SITE.bansouMonths}ヶ月、つっちーが月${SITE.bansouPerMonth}回オンラインでとなりを走る瞑想の伴走プラン。会員機能と瞑想 動画講座Iもすべて込み。`,
};

const Buy = ({ wide }: { wide?: boolean }) => (
  <Link href="/apply?plan=bansou" className="btn gold" style={{ width: wide ? "100%" : "min(88vw,420px)", padding: "20px 28px", fontSize: 18, fontWeight: 700 }}>伴走プランを申し込む</Link>
);
const total = SITE.bansouPerMonth * SITE.bansouMonths;

const FOR = [
  "ひとりだと、瞑想がどうしても続かない",
  "瞑想はしているけど、毎日の選び方や行動まで変わった実感がない",
  "考えすぎ・感情の波から、根っこから抜けたい",
  "なりたい姿はあるのに、何から変えればいいかわからない",
  "自分に合う瞑想のやり方を、プロと一緒に決めたい",
];
const GET = [
  ["月" + SITE.bansouPerMonth + "回のオンライン", `つっちーと1対1で、${SITE.bansouMonths}ヶ月で計${total}回。あなたの状態に合わせて、瞑想のやり方と日々の過ごし方を一緒に決めます。`],
  ["瞑想 動画講座I（全10回）", "微分瞑想・臨場感瞑想まで、全10回の動画と資料がすべて見られます（第9・10回は公開後に追加）。"],
  ["くう会員のすべての機能", "毎日の瞑想タイマーと記録、育つ竜、メディア・音声、月1回の思想講座、つっちーへの質問。"],
  ["公式LINEでの相談", "オンラインの日程調整や、ちょっとした相談はくう公式LINEで。"],
];
const STEPS = [
  ["申し込む", "フォームに名前とメールを入れて、支払い方法（カード一括・カード6回分割・銀行振込）を選ぶだけ。"],
  ["メールが届く", "お支払いのリンクか、振込先がメールで届きます。"],
  ["アカウントをつくる", "カードの方は、お支払いのあとそのまま登録画面へ。振込の方は、入金確認後にメールでご案内します。"],
  ["公式LINEで日程を決める", "くう公式LINEに「伴走」と送ると、初回オンラインの日程調整がはじまります。"],
  ["伴走スタート", `初回で、いまの状態となりたい姿を整理。そこから${SITE.bansouMonths}ヶ月、となりを走ります。`],
];
const FAQ = [
  ["オンラインは何を使いますか？", "Zoomなどのビデオ通話です。初回の日時と一緒にURLをお送りします。"],
  ["日程はどう決めますか？", "毎回、くう公式LINEで都合のいい日時をすり合わせて決めます。"],
  ["瞑想ははじめてでも大丈夫ですか？", "大丈夫です。はじめての方こそ、やり方を一緒に決められるので続けやすくなります。"],
  [`${SITE.bansouMonths}ヶ月が終わったらどうなりますか？`, `くう会員として、月額${yen(SITE.monthly)}（税込）で続けられます。続けるかどうかは、そのときに決めてOKです。`],
  ["動画講座だけ買っている場合は？", "伴走プランには動画講座が含まれています。くわしくは公式LINEでご相談ください。"],
  ["支払い方法は？", `クレジットカード（一括、または${SITE.bansouInstallCount}回分割：毎月${yen(SITE.bansouInstallAmount)}）と、銀行振込（一括）から選べます。`],
];

export default function BansouLP() {
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ paddingTop: 48, paddingBottom: 60, maxWidth: 760 }}>
        <section style={{ textAlign: "center" }}>
          <p className="en">ACCOMPANY PLAN</p>
          <h1 style={{ fontSize: "clamp(28px,5vw,40px)", margin: "8px 0 14px" }}>伴走プラン</h1>
          <p className="mincho" style={{ fontSize: "clamp(18px,3vw,22px)", margin: "0 0 14px" }}>ひとりで続けるより、確実に変わる。</p>
          <p>{SITE.bansouMonths}ヶ月間、つっちーが月{SITE.bansouPerMonth}回オンラインでとなりを走ります。<br />瞑想を、考え方と行動が変わるところまで。</p>
          <div className="row" style={{ justifyContent: "center", margin: "18px 0 24px" }}>
            <span className="tag gold">{SITE.bansouMonths}ヶ月</span>
            <span className="tag gold">オンライン 計{total}回</span>
            <span className="tag gold">動画講座I込み</span>
            <span className="tag gold">会員機能すべて</span>
          </div>
          <Buy />
          <p className="muted" style={{ marginTop: 10 }}>{yen(SITE.bansou)}（税別）／税込 {yen(SITE.bansouTaxIn)}</p>
        </section>

        <h2 style={{ marginTop: 56 }}>こんな方へ</h2>
        <div className="card"><ul style={{ margin: 0, paddingLeft: 20, lineHeight: 2 }}>{FOR.map((t) => <li key={t}>{t}</li>)}</ul></div>

        <h2 style={{ marginTop: 48 }}>{SITE.bansouMonths}ヶ月で進むこと</h2>
        <div className="grid">
          {[
            ["手放す", "いま頭の中にあるものを一緒に整理。あなたに合う瞑想のやり方を決めます。"],
            ["入れる", "動画講座と思想講座で、新しい考え方と価値基準を入れていきます。"],
            ["変わる", "毎回のオンラインで、日々の選び方・行動がどう変わったかを一緒に確かめます。"],
          ].map(([h, t], i) => (
            <div className="card" key={h}><span className="tag gold">STEP {i + 1}</span><h3 style={{ margin: "10px 0 6px" }}>{h}</h3><p className="muted" style={{ margin: 0 }}>{t}</p></div>
          ))}
        </div>

        <h2 style={{ marginTop: 48 }}>含まれるもの</h2>
        <div style={{ display: "grid", gap: 10 }}>
          {GET.map(([h, t]) => <div className="card" key={h} style={{ padding: "16px 20px" }}><h3 style={{ margin: "0 0 6px" }}>{h}</h3><p className="muted" style={{ margin: 0 }}>{t}</p></div>)}
        </div>

        <h2 style={{ marginTop: 48 }}>はじまるまでの流れ</h2>
        <div className="grid">
          {STEPS.map(([h, t], i) => <div className="card" key={h}><span className="tag gold">{i + 1}</span><h3 style={{ margin: "10px 0 6px" }}>{h}</h3><p className="muted" style={{ margin: 0 }}>{t}</p></div>)}
        </div>

        <h2 style={{ marginTop: 48 }}>伴走する人</h2>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>つっちー（土屋千穂）</h3>
          <p style={{ margin: 0 }}>くう（KUU）主宰。2025年10月から毎日瞑想を続け、「この1年でいちばん大きな変化」と話す。理学療法士として1万人のリハビリに携わってきた経験から、体と心の両方から瞑想を伝えている。</p>
        </div>

        <h2 style={{ marginTop: 48 }}>料金</h2>
        <div className="card" style={{ textAlign: "center" }}>
          <p className="price">{yen(SITE.bansou)}<small>（税別）</small></p>
          <p className="muted" style={{ marginTop: 0 }}>税込 {yen(SITE.bansouTaxIn)}・{SITE.bansouMonths}ヶ月<br />カード一括／カード{SITE.bansouInstallCount}回分割（毎月{yen(SITE.bansouInstallAmount)}）／銀行振込</p>
          <table style={{ textAlign: "left", margin: "16px auto 22px", maxWidth: 520 }}>
            <tbody>
              <tr><th>オンライン</th><td>月{SITE.bansouPerMonth}回 × {SITE.bansouMonths}ヶ月（計{total}回）</td></tr>
              <tr><th>込みのもの</th><td>くう会員のすべての機能／瞑想 動画講座I（全{SITE.lessonsCount}回・資料つき）</td></tr>
              <tr><th>{SITE.bansouMonths}ヶ月のあと</th><td>月額 {yen(SITE.monthly)}（税込）で会員を続けられます</td></tr>
            </tbody>
          </table>
          <Buy wide />
        </div>

        <h2 style={{ marginTop: 48 }}>よくある質問</h2>
        <div style={{ display: "grid", gap: 10 }}>
          {FAQ.map(([qq, a]) => (
            <details key={qq} className="card" style={{ padding: "16px 20px" }}>
              <summary style={{ cursor: "pointer", fontWeight: 600 }}>{qq}</summary>
              <p className="muted" style={{ margin: "10px 0 0" }}>{a}</p>
            </details>
          ))}
        </div>

        <section className="card" style={{ textAlign: "center", marginTop: 48 }}>
          <p className="mincho" style={{ fontSize: 20, margin: "0 0 8px" }}>ひとりで続けるより、確実に変わる。</p>
          <p className="muted" style={{ marginTop: 0 }}>{yen(SITE.bansou)}（税別）／税込 {yen(SITE.bansouTaxIn)}</p>
          <Buy />
          <p className="muted" style={{ marginTop: 14, fontSize: 13 }}>迷ったら <a href={SITE.line} target="_blank" rel="noreferrer">くう公式LINE</a> で気軽にご相談ください。</p>
        </section>
        <p style={{ textAlign: "center", marginTop: 28 }}><Link href="/course" className="btn ghost">動画講座だけ見たい方はこちら</Link></p>
      </main>
      <footer><Link href="/tokushoho">特定商取引法に基づく表記</Link><br /><br />© {SITE.name}</footer>
    </>
  );
}
