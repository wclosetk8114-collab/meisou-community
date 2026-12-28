import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { SITE } from "@/lib/site";

export const metadata = {
  title: `1月1日スタート 瞑想31日間チャレンジ（無料）｜${SITE.name}`,
  description: "2027年1月1日から31日間、毎日5分の瞑想をみんなで続ける無料チャレンジ。参加は無料のLINEオープンチャットから。",
  openGraph: { title: "1月1日スタート 瞑想31日間チャレンジ（無料）", description: "毎日5分、31日間。みんなで続ける瞑想チャレンジ。" },
};

const Join = ({ wide }: { wide?: boolean }) => (
  <a href={SITE.freeOpenchat} target="_blank" rel="noreferrer" className="btn gold" style={{ width: wide ? "100%" : "min(88vw,420px)", padding: "22px 30px", fontSize: 19, fontWeight: 700, letterSpacing: ".1em" }}>無料で参加する</a>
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
      <section className="ch-hero">
        <div className="ch-stars" />
        <div className="ch-glow" />
        <div className="ch-horizon" />
        <div className="ch-inner">
          <p className="ch-en">2027 NEW YEAR ・ MEDITATION CHALLENGE</p>
          <div className="ch-badge">
            <svg className="ch-ring" viewBox="0 0 300 300" aria-hidden="true">
              {Array.from({ length: 31 }).map((_, i) => {
                const a = (i / 31) * Math.PI * 2 - Math.PI / 2;
                const r1 = 136, r2 = i === 0 ? 148 : 144;
                return <line key={i} x1={150 + Math.cos(a) * r1} y1={150 + Math.sin(a) * r1} x2={150 + Math.cos(a) * r2} y2={150 + Math.sin(a) * r2}
                  stroke={i === 0 ? "#f3d9a4" : "rgba(255,255,255,.45)"} strokeWidth={i === 0 ? 2.4 : 1} strokeLinecap="round" />;
              })}
            </svg>
            <div className="ch-num">31<span>DAYS</span></div>
          </div>
          <h1 className="ch-title">瞑想31日間チャレンジ</h1>
          <p className="ch-copy">新しい年は、静けさからはじめよう。</p>
          <div className="ch-meta"><span>1.1 → 1.31</span><i /><span>毎日5分</span><i /><span>参加無料</span></div>
          <a href={SITE.freeOpenchat} target="_blank" rel="noreferrer" className="ch-cta">無料で参加する</a>
        </div>
        <style>{`
          .ch-hero{position:relative;overflow:hidden;color:#fff;text-align:center;min-height:min(92vh,780px);display:flex;align-items:center;justify-content:center;
            background:linear-gradient(180deg,#070d22 0%,#0f1d45 30%,#24407a 58%,#6f7fa8 76%,#d9b98e 92%,#f4dcb0 100%)}
          .ch-stars{position:absolute;inset:0 0 40% 0;opacity:.7;
            background-image:radial-gradient(1px 1px at 12% 18%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 28% 8%,#fff 50%,transparent 51%),
            radial-gradient(1.5px 1.5px at 44% 22%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 63% 12%,#fff 50%,transparent 51%),
            radial-gradient(1px 1px at 78% 26%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 88% 9%,#fff 50%,transparent 51%),
            radial-gradient(1px 1px at 6% 40%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 94% 44%,#fff 50%,transparent 51%),
            radial-gradient(1px 1px at 36% 36%,rgba(255,255,255,.7) 50%,transparent 51%),radial-gradient(1px 1px at 71% 38%,rgba(255,255,255,.7) 50%,transparent 51%)}
          .ch-glow{position:absolute;left:50%;bottom:-180px;width:1100px;height:420px;transform:translateX(-50%);border-radius:50%;
            background:radial-gradient(ellipse at 50% 50%,rgba(255,244,220,.9) 0%,rgba(255,218,168,.4) 30%,rgba(255,218,168,0) 68%);filter:blur(6px)}
          .ch-horizon{position:absolute;left:0;right:0;bottom:64px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent)}
          .ch-inner{position:relative;padding:72px 20px 110px;display:flex;flex-direction:column;align-items:center}
          .ch-en{font-family:"Cormorant Garamond",serif;font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1;letter-spacing:.38em;font-size:11.5px;color:#f3d9a4;margin:0 0 22px}
          .ch-badge{position:relative;width:clamp(200px,42vw,260px);aspect-ratio:1;display:flex;align-items:center;justify-content:center}
          .ch-ring{position:absolute;inset:0;width:100%;height:100%;animation:chspin 90s linear infinite}
          @keyframes chspin{to{transform:rotate(360deg)}}
          .ch-num{font-family:"Cormorant Garamond",serif;font-weight:300;font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1;
            font-size:clamp(84px,17vw,112px);line-height:1;letter-spacing:.02em;text-shadow:0 0 30px rgba(255,255,255,.25)}
          .ch-num span{display:block;font-size:11px;letter-spacing:.7em;padding-left:.7em;margin-top:8px;color:rgba(255,255,255,.7)}
          .ch-title{color:#fff;font-size:clamp(25px,4.6vw,38px);margin:30px 0 10px;letter-spacing:.14em;font-weight:500}
          .ch-copy{font-family:"Shippori Mincho",serif;font-size:clamp(15px,2.4vw,18px);margin:0;color:rgba(255,255,255,.88);letter-spacing:.1em}
          .ch-meta{display:flex;align-items:center;gap:14px;margin:26px 0 0;font-size:13px;letter-spacing:.14em;color:rgba(255,255,255,.9)}
          .ch-meta i{width:4px;height:4px;border-radius:50%;background:#f3d9a4;display:inline-block}
          .ch-cta{margin-top:30px;display:inline-block;width:min(88vw,420px);padding:22px 30px;font-size:clamp(18px,2.6vw,21px);border-radius:999px;background:#fff;color:#0f1d45;font-weight:700;letter-spacing:.12em;
            text-decoration:none;box-shadow:0 10px 30px rgba(8,16,40,.35)}
          .ch-cta:hover{background:#fdf6e8}
        `}</style>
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
      <footer><Link href="/tokushoho">特定商取引法に基づく表記</Link><br /><br />© {SITE.name}</footer>
    </>
  );
}
