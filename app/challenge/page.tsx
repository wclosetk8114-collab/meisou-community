import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { SITE } from "@/lib/site";

export const metadata = {
  title: `1月1日スタート 瞑想31日間チャレンジ（無料）｜${SITE.name}`,
  description: "2027年1月1日から31日間、毎日5分の瞑想をみんなで続ける無料チャレンジ。参加は無料のLINEオープンチャットから。",
  openGraph: { title: "1月1日スタート 瞑想31日間チャレンジ（無料）", description: "毎日5分、31日間。みんなで続ける瞑想チャレンジ。", images: ["/challenge/kv.webp"] },
};

const Join = ({ wide }: { wide?: boolean }) => (
  <a href={SITE.freeOpenchat} target="_blank" rel="noreferrer" className="btn gold" style={wide ? { width: "100%" } : undefined}>無料で参加する（オープンチャット）</a>
);

const WEEKS = [
  ["1/1〜1/7", "まず、座る", "1日5分、目を閉じて呼吸を感じるだけ。うまくやろうとしなくてOK。"],
  ["1/8〜1/14", "呼吸を数える", "吐くたびに1から10まで数える。考えごとに気づいたら、また1から。"],
  ["1/15〜1/21", "体と心に気づく", "体をスキャンする瞑想や、書く瞑想で、自分の状態に気づく練習。"],
  ["1/22〜1/31", "やさしさと、ふりかえり", "感謝の瞑想・やさしさの瞑想。最後の日に、31日間をふりかえります。"],
];
const HOW = [
  ["オープンチャットに入る", "無料のLINEオープンチャットに参加。ニックネームでOKです。"],
  ["毎日5分、瞑想する", "くうの瞑想タイマーを使えば、時間をはかって記録も残せます。"],
  ["「できた」を報告する", "オープンチャットに一言。みんなの報告が、続ける力になります。"],
];
const FAQ = [
  ["本当に無料ですか？", "はい、無料です。参加はLINEのオープンチャットからで、お金は一切かかりません。"],
  ["途中から参加できますか？", "できます。気づいた日がスタートの日。途中で休んでも、また戻ってくればOKです。"],
  ["瞑想ははじめてです", "大丈夫です。1週目は「5分座るだけ」から。やり方はメディアの記事でも紹介しています。"],
  ["忙しくて5分とれない日は？", "1分でもOKです。「やらなかった」より「1分やった」が続けるコツです。"],
  ["顔や本名は出ますか？", "オープンチャットはニックネームで参加できます。顔や本名を出す必要はありません。"],
];

export default function Challenge() {
  return (
    <>
      <PublicHeader />
      <section style={{ position: "relative", overflow: "hidden", color: "#fff", textAlign: "center" }}>
        <picture>
          <source media="(max-width: 640px)" srcSet="/challenge/kv-sp.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/challenge/kv.webp" alt="夜明けの丘で瞑想する人と、31日をあらわす光の道" style={{ display: "block", width: "100%", height: "min(88vh, 760px)", objectFit: "cover", objectPosition: "center bottom" }} />
        </picture>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,18,44,.55) 0%, rgba(10,18,44,.15) 45%, rgba(10,18,44,0) 70%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: "clamp(28px, 7vh, 72px)", padding: "0 20px" }}>
          <p className="en" style={{ color: "#f3dfae" }}>31 DAYS MEDITATION CHALLENGE</p>
          <p style={{ display: "inline-block", margin: "14px 0 0", padding: "4px 16px", border: "1px solid rgba(255,255,255,.6)", borderRadius: 999, fontSize: 13, letterSpacing: ".12em" }}>2027.1.1 START・参加無料</p>
          <h1 style={{ color: "#fff", fontSize: "clamp(30px,6vw,54px)", margin: "16px 0 10px", textShadow: "0 2px 18px rgba(0,0,0,.35)" }}>瞑想31日間チャレンジ</h1>
          <p className="mincho" style={{ color: "#fff", fontSize: "clamp(17px,3vw,24px)", margin: 0, textShadow: "0 2px 12px rgba(0,0,0,.4)" }}>新しい年は、静けさからはじめよう。</p>
        </div>
      </section>
      <main className="narrow" style={{ paddingTop: 36, paddingBottom: 60, maxWidth: 760 }}>
        <section style={{ textAlign: "center" }}>
          <p>1月1日から31日間、毎日5分。<br />ひとりだと続かない瞑想を、みんなで続けるチャレンジです。</p>
          <div style={{ margin: "20px 0 8px" }}><Join /></div>
          <p className="muted" style={{ fontSize: 13 }}>LINEのオープンチャットに入るだけ。ニックネームで参加できます。</p>
        </section>

        <h2 style={{ marginTop: 56 }}>なぜ31日？</h2>
        <div className="card">
          <p style={{ margin: 0 }}>新しいことは、最初の1ヶ月がいちばん大変です。<br />でも1ヶ月続くと、瞑想は「がんばること」から「歯みがきのような習慣」に変わっていきます。<br />年のはじめの31日間を、みんなでいっしょに越えましょう。</p>
        </div>

        <h2 style={{ marginTop: 48 }}>参加のしかた</h2>
        <div className="grid">
          {HOW.map(([h, t], i) => <div className="card" key={h}><span className="tag gold">{i + 1}</span><h3 style={{ margin: "10px 0 6px" }}>{h}</h3><p className="muted" style={{ margin: 0 }}>{t}</p></div>)}
        </div>

        <h2 style={{ marginTop: 48 }}>31日間の流れ</h2>
        <div style={{ display: "grid", gap: 10 }}>
          {WEEKS.map(([d, h, t]) => (
            <div className="card" key={d} style={{ padding: "16px 20px" }}>
              <span className="tag gold">{d}</span>
              <h3 style={{ margin: "10px 0 6px" }}>{h}</h3>
              <p className="muted" style={{ margin: 0 }}>{t}</p>
            </div>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 10 }}>それぞれのやり方は、<Link href="/media?g=howto">メディアの「いろいろな瞑想」</Link>でも読めます。</p>

        <h2 style={{ marginTop: 48 }}>もっと続けやすくする</h2>
        <div className="grid">
          <div className="card">
            <h3 style={{ marginTop: 0 }}>瞑想タイマーで記録</h3>
            <p className="muted">時間をはかって、続けた日数を記録。続けるほど、卵から竜が育ちます。</p>
            <Link href="/try" className="btn ghost small">無料で瞑想をはじめる</Link>
          </div>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>毎朝7時のLINE</h3>
            <p className="muted">くう公式LINEに登録すると、毎朝「今日の瞑想」のお知らせが届きます。</p>
            <a href={SITE.line} target="_blank" rel="noreferrer" className="btn ghost small">公式LINEに登録する</a>
          </div>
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
          <p className="mincho" style={{ fontSize: 20, margin: "0 0 8px" }}>1月1日、いっしょにはじめましょう。</p>
          <p className="muted" style={{ marginTop: 0 }}>参加無料・ニックネームでOK</p>
          <Join />
        </section>
      </main>
      <footer>© {SITE.name}</footer>
    </>
  );
}
