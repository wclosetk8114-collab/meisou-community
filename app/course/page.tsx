import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { SITE, yen } from "@/lib/site";
import { LESSONS, RELEASED } from "@/lib/course";

export const metadata = {
  title: `瞑想 動画講座I｜${SITE.name}`,
  description: "毎日の瞑想の、その先へ。思考と視座をひろげる瞑想を、全10回の動画と資料で学ぶ講座。微分瞑想・臨場感瞑想まで。",
};

const buy = () => SITE.coursePayLink || SITE.line;
const BuyBtn = ({ wide }: { wide?: boolean }) => (
  <a href={buy()} target="_blank" rel="noreferrer" className="btn gold" style={wide ? { width: "100%" } : undefined}>
    {SITE.coursePayLink ? "講座を申し込む" : "公式LINEで申し込む"}
  </a>
);

const FOR = [
  "毎日の瞑想が習慣になってきて、次になにをすればいいか知りたい",
  "リラックスだけで終わらず、考え方や行動まで変えたい",
  "感情に振りまわされる自分を、根っこからほどきたい",
  "なりたい自分はあるのに、なかなか動けない",
  "虚次元の考え方を、瞑想として体で理解したい",
];
const STEPS3 = [
  ["手放す", "頭をいっぱいにしている思考や感情を、瞑想でとっ払う。"],
  ["入れる", "あいたところに、新しい視点と価値基準を入れる。"],
  ["変わる", "なりたい自分を無意識に入れて、行動まで変わっていく。"],
];
const INCLUDE = [
  `講義動画 全10回（いまは第${RELEASED}回まで公開・約9時間半）`,
  "各回の資料（スライド・講義ノート）",
  "何度でもくり返し見られる",
  "第9回・第10回は、公開されたら追加料金なしで見られます",
  "瞑想の質問は、くうの「質問」からつっちーに",
];
const FAQ = [
  ["瞑想ははじめてです。受けられますか？", "受けられます。ただ、この講座は「毎日の瞑想」の次の段階です。まずはくうの無料の瞑想タイマーで毎日5分を続けてみて、慣れてきたころに受けるのがいちばん身になります。"],
  ["月額会員でなくても受講できますか？", "できます。講座だけのお申し込みでOKです。お申し込み後につくるアカウントで、瞑想の記録や育つ竜も無料で使えます。"],
  ["いつから見られますか？", "お支払いが終わったらすぐです。アカウントをつくると、そのまま動画と資料のページが開きます。次からはログインするだけで講座のページに入れます。"],
  ["第9回・第10回はどうなりますか？", "いま準備中です。公開されたら、受講中の方は追加料金なしでそのまま見られます。"],
  ["支払い方法は？", SITE.coursePayLink ? "クレジットカードでのお支払いです（一回払い）。" : "公式LINEからお申し込みいただくと、お支払い方法をご案内します。"],
  ["わからないところは質問できますか？", "できます。くうの「質問」から送ってください。つっちー本人が答えます。"],
];

export default function CourseLP() {
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ paddingTop: 48, paddingBottom: 60, maxWidth: 760 }}>
        <section style={{ textAlign: "center" }}>
          <p className="en">MEDITATION COURSE</p>
          <h1 style={{ fontSize: "clamp(28px,5vw,40px)", margin: "8px 0 14px" }}>瞑想 動画講座I</h1>
          <p className="mincho" style={{ fontSize: "clamp(18px,3vw,22px)", margin: "0 0 14px" }}>静けさの、その先へ。</p>
          <p>毎日の瞑想で、頭がからっぽになってきたら次の段階へ。<br />思考と視座をひろげる瞑想を、全{SITE.lessonsCount}回の動画と資料で学びます。</p>
          <div className="row" style={{ justifyContent: "center", margin: "18px 0 24px" }}>
            <span className="tag gold">全{SITE.lessonsCount}回（第{RELEASED}回まで公開中）</span>
            <span className="tag gold">約9時間半</span>
            <span className="tag gold">資料つき</span>
            <span className="tag gold">くり返し見られる</span>
          </div>
          <BuyBtn />
          <p className="muted" style={{ marginTop: 10 }}>{yen(SITE.course)}（税別）／税込 {yen(SITE.courseTaxIn)}</p>
        </section>

        <h2 style={{ marginTop: 56 }}>こんな方へ</h2>
        <div className="card">
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 2 }}>{FOR.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>

        <h2 style={{ marginTop: 48 }}>リラックスで、終わらせない</h2>
        <p>よくある瞑想は、心を落ち着けるところまで。<br />この講座では、その先の「視座をひろげて、行動が変わる」ところまで進みます。</p>
        <div className="grid" style={{ marginTop: 12 }}>
          {STEPS3.map(([h, t], i) => (
            <div className="card" key={h}>
              <span className="tag gold">STEP {i + 1}</span>
              <h3 style={{ margin: "10px 0 6px" }}>{h}</h3>
              <p className="muted" style={{ margin: 0 }}>{t}</p>
            </div>
          ))}
        </div>

        <h2 style={{ marginTop: 48 }}>カリキュラム</h2>
        <p className="muted">各回の見出しをタップすると、内容が見られます。</p>
        <div style={{ display: "grid", gap: 10 }}>
          {LESSONS.map((l) => (
            <details key={l.no} className="card" style={{ padding: "16px 20px" }}>
              <summary style={{ cursor: "pointer", listStyle: "none" }}>
                <span className="tag gold">第{l.no}回</span>{" "}
                {l.video ? <span className="muted" style={{ fontSize: 13 }}>{l.time}</span> : <span className="soon-tag">Coming soon</span>}
                <div style={{ fontWeight: 600, marginTop: 8 }}>{l.title}</div>
              </summary>
              <p className="muted" style={{ margin: "10px 0 0" }}>{l.desc}</p>
            </details>
          ))}
        </div>

        <h2 style={{ marginTop: 48 }}>受講のながれ</h2>
        <div className="grid">
          {[
            ["1", "申し込む", SITE.coursePayLink ? "下のボタンから、カードでお支払い。" : "公式LINEから申し込み。"],
            ["2", "アカウントをつくる", "名前・メール・パスワードを入れるだけ。くうに登録済みならログインでOK。"],
            ["3", "すぐに見られる", "動画と資料のページが開きます。次からはログインするだけ。"],
          ].map(([n, h, t]) => (
            <div className="card" key={n}><span className="tag gold">{n}</span><h3 style={{ margin: "10px 0 6px" }}>{h}</h3><p className="muted" style={{ margin: 0 }}>{t}</p></div>
          ))}
        </div>

        <h2 style={{ marginTop: 48 }}>講師</h2>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>つっちー（土屋千穂）</h3>
          <p style={{ margin: 0 }}>くう（KUU）主宰。2025年10月から毎日瞑想を続け、「この1年でいちばん大きな変化」と話す。理学療法士として1万人のリハビリに携わってきた経験から、体と心の両方から瞑想を伝えている。この講座は、実際に開いてきた瞑想講座の講義をまとめたもの。</p>
        </div>

        <h2 style={{ marginTop: 48 }}>料金</h2>
        <div className="card" style={{ textAlign: "center" }}>
          <p className="price">{yen(SITE.course)}<small>（税別）</small></p>
          <p className="muted" style={{ marginTop: 0 }}>税込 {yen(SITE.courseTaxIn)}・一回払い</p>
          <ul style={{ textAlign: "left", margin: "16px auto 22px", maxWidth: 460, paddingLeft: 20, lineHeight: 1.9 }}>
            {INCLUDE.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <BuyBtn wide />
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
          <p className="mincho" style={{ fontSize: 20, margin: "0 0 8px" }}>静けさの、その先へ。</p>
          <p className="muted" style={{ marginTop: 0 }}>{yen(SITE.course)}（税別）／税込 {yen(SITE.courseTaxIn)}</p>
          <BuyBtn />
        </section>
        <p style={{ textAlign: "center", marginTop: 28 }}><Link href="/login" className="btn ghost">受講中の方はログイン</Link></p>
      </main>
      <footer><Link href="/tokushoho">特定商取引法に基づく表記</Link><br /><br />© {SITE.name}</footer>
    </>
  );
}
