import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import Intro from "@/components/Intro";
import Dragon from "@/components/Dragon";
import { DRAGON_STAGES, EGGS } from "@/lib/dragon";
import { SITE, yen, joinHref, freeCampaign } from "@/lib/site";
import { q } from "@/lib/db";



export const revalidate = 300;

const compare: [string, boolean, boolean, boolean, boolean][] = [
  ["イベント・最新情報のお知らせ", true, true, true, true],
  ["つっちーのラジオ（瞑想・感情の手放し方など）", true, true, true, true],
  ["瞑想タイマー（呼吸法・ヒーリング音楽）", true, true, false, true],
  ["記録と、育つ竜（無料登録で）", true, true, false, true],
  ["メディア記事・ラジオのまとめ（無料登録で全部読める）", true, true, false, true],
  ["一緒に瞑想する仲間・募集", false, true, false, true],
  ["会員だけの音声（ガイド瞑想など）", false, true, false, true],
  ["月1回 思想講座（ライブ＋録画）", false, true, false, true],
  ["つっちーAIに質問（無料登録で）", true, true, false, true],
  ["LINEで毎日のお知らせ・記録", false, true, false, true],
  ["会員向けオープンチャット", false, true, false, true],
  ["瞑想 動画講座I（全10回）", false, false, true, true],
  ["つっちーと月2回のオンライン伴走", false, false, false, true],
];



export default async function Home() {
  const latest = await q<{ id: string; kind: string; title: string; ex: string; d: string }>(
    "select id, kind, title, left(body, 70) ex, to_char(created_at at time zone 'Asia/Tokyo','YYYY.MM.DD') d from meisou.posts where kind in ('article','radio') and published order by created_at desc limit 3").catch(() => []);
  const campaign = freeCampaign();
  return (
    <>
      <PublicHeader dark />
      <main>
        {Date.now() < Date.parse("2026-11-29T00:00:00+09:00") && (
          <div className="preopen">期間限定 先行オープン中（11/28まで）<span>・正式オープンは12/1です</span></div>
        )}
        <section className="hero">
          <span className="vert l">静けさにもどる</span>
          <span className="vert r">視座が、ひらく</span>
          <div className="wrap">
            <div className="orbit"><span /><span /><span /><div className="sat"><i /></div></div>
            <p className="en">{SITE.en}</p>
            <h1><span>毎日、瞑想で</span><span>静けさにもどる。</span><br /><span>そこから、</span><span>視座がひらく。</span></h1>
            <p className="muted" style={{ fontSize: 15 }}>瞑想×思想の、会員制コミュニティ。</p>
            <div className="spacer" />
            <div className="row" style={{ justifyContent: "center", gap: 14 }}>
              <a href={campaign ? "/join-free" : joinHref()} className="btn">{campaign ? "無料ではじめる" : "初月無料ではじめる"}</a>
              <Link href="/login" className="btn ghost noarrow">ログイン</Link>
            </div>
          </div>
          <span className="scroll">SCROLL</span>
        </section>

        <section className="section" style={{ paddingTop: 28, paddingBottom: 8 }}>
          <div className="narrow">
            <div className="card" style={{ textAlign: "center", border: "1px solid #b8963e" }}>
              <a href={SITE.line} target="_blank" rel="noreferrer"><img src="/archive1220.jpg" alt="村主悠真 × つっちー 無料オンライン対談「なぜあの人は、迷わず願いを叶えていくのか。」" style={{ width: "100%", height: "auto", display: "block", borderRadius: 6, marginBottom: 14 }} /></a>
              <p className="label" style={{ justifyContent: "center" }}>公式LINE 登録プレゼント</p>
              <h2 style={{ fontSize: 21, margin: "6px 0 4px" }}>なぜあの人は、迷わず願いを叶えていくのか。</h2>
              <p className="muted" style={{ marginTop: 0 }}>─ 村主悠真さんに聞く、約40年の瞑想と「虚次元」</p>
              <p style={{ fontSize: 14.5 }}>12/20に開催した、村主悠真さん × つっちーの無料オンライン対談。<br />そのアーカイブ（約1時間25分）を、くう公式LINEに登録した方にプレゼントしています。</p>
              <a href={SITE.line} target="_blank" rel="noreferrer" className="btn noarrow" style={{ background: "#06c755", borderColor: "#06c755" }}>公式LINEに登録してアーカイブを受け取る</a>
              <p className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>すでに友だちの方は、LINEで「アーカイブ」と送ってください。</p>
            </div>
          </div>
        </section>

        <section className="section steps-band" style={{ paddingTop: 20 }}>
          <div className="narrow" style={{ textAlign: "center" }}>
            {campaign && <p className="preopen" style={{ marginBottom: 18 }}>オープン記念：12/31まで、会員の機能（通常{yen(SITE.monthly)}／月）がぜんぶ無料</p>}
            <h2 style={{ fontSize: 24 }}>まずは、この2つに登録してください</h2>
            <p className="muted">お知らせ・イベント・一緒に瞑想の声かけは、LINEに届きます。</p>
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", marginTop: 16 }}>
              <a href={SITE.line} target="_blank" rel="noreferrer" className="card" style={{ textDecoration: "none", color: "inherit", background: "linear-gradient(160deg,#f1fff5,#ffffff)", border: "2px solid #06c755" }}>
                <p style={{ margin: 0 }}><span style={{ display: "inline-block", background: "#06c755", color: "#fff", borderRadius: 999, padding: "3px 14px", fontSize: 12, fontWeight: 700 }}>1　あなた専用（1対1）</span></p>
                <h3 style={{ margin: "12px 0 4px" }}>くう公式LINE</h3>
                <p style={{ margin: "0 0 8px", fontWeight: 600 }}>あなたにだけ届くお知らせ</p>
                <ul className="muted" style={{ fontSize: 13, textAlign: "left", margin: "0 auto 14px", paddingLeft: 18, maxWidth: 260, lineHeight: 1.8 }}>
                  <li>毎朝7時の瞑想のお知らせ</li>
                  <li>瞑想の記録・竜の成長</li>
                  <li>つっちーへの質問</li>
                  <li>特典：村主悠真さん対談アーカイブ</li>
                </ul>
                <span className="btn noarrow" style={{ background: "#06c755", borderColor: "#06c755", width: "100%" }}>LINEで友だち追加</span>
              </a>
              <a href={SITE.freeOpenchat} target="_blank" rel="noreferrer" className="card" style={{ textDecoration: "none", color: "inherit", background: "linear-gradient(160deg,#eef4ff,#ffffff)", border: "2px solid #3b6db5" }}>
                <p style={{ margin: 0 }}><span style={{ display: "inline-block", background: "#3b6db5", color: "#fff", borderRadius: 999, padding: "3px 14px", fontSize: 12, fontWeight: 700 }}>2　みんなで（グループ）</span></p>
                <h3 style={{ margin: "12px 0 4px" }}>くうのオープンチャット</h3>
                <p style={{ margin: "0 0 8px", fontWeight: 600 }}>みんなが集まる場所</p>
                <ul className="muted" style={{ fontSize: 13, textAlign: "left", margin: "0 auto 14px", paddingLeft: 18, maxWidth: 260, lineHeight: 1.8 }}>
                  <li>イベント・講座の案内</li>
                  <li>みんなの瞑想のようす</li>
                  <li>1/1からの瞑想31日間チャレンジ</li>
                  <li>ニックネーム・匿名で入れます</li>
                </ul>
                <span className="btn noarrow" style={{ background: "#3b6db5", borderColor: "#3b6db5", width: "100%" }}>オープンチャットに参加</span>
              </a>
            </div>
            {campaign && <p style={{ marginTop: 18 }}><a href="/join-free" className="btn gold">会員の機能を無料ではじめる</a></p>}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 20 }}>
          <div className="wrap" style={{ textAlign: "center" }}>
            <p className="label" style={{ justifyContent: "center" }}>My dragon</p>
            <h2 style={{ fontSize: 26 }}>瞑想して記録するほど、あなたの竜が育つ</h2>
            <p className="muted">はじめは、ひとつの卵から。瞑想した時間がたまるほど、卵がかえって、少しずつ大きくなります。<br />卵は5色から選べて、名前もあなたがつけられます。</p>
            <div className="dg-grow">
              {DRAGON_STAGES.map((s) => (
                <div key={s.key} className="dg-grow-item">
                  <Dragon stage={s.key} size={110} />
                  <b>{s.name}</b>
                  <span className="muted">{s.min === 0 ? "スタート" : `合計${s.min}分〜`}</span>
                </div>
              ))}
            </div>
            <div className="dg-eggs">
              {EGGS.map((e) => (
                <div key={e.key}><Dragon stage="egg" egg={e.key} size={56} /><span className="muted">{e.name.replace("の卵", "")}</span></div>
              ))}
            </div>
            <p style={{ marginTop: 18 }}><a href="/try" className="btn">登録なしで、卵を育てはじめる</a></p>
            <p className="muted" style={{ fontSize: 12.5 }}>無料登録すると、記録と竜がどの端末でも残ります。</p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <p className="label" style={{ justifyContent: "center" }}>Media</p>
            <h2 style={{ fontSize: 26, textAlign: "center" }}>メディア・ラジオのまとめ</h2>
            <p className="muted" style={{ textAlign: "center" }}>瞑想のこと、感情の捉え方や手放し方。{campaign ? "12/31までは、登録なしで全部読めます。" : "登録なしでも途中まで、無料登録で全部読めます。"}</p>
            <div className="grid" style={{ marginTop: 16 }}>
              {latest.map((p) => (
                <Link key={p.id} href={`/media/${p.id}`} className="card" style={{ textDecoration: "none", color: "inherit" }}>
                  <span className="muted" style={{ fontSize: 12.5 }}>{p.kind === "radio" && <span className="tag gold" style={{ fontSize: 11, marginRight: 8 }}>ラジオ</span>}{p.d}</span>
                  <h3 style={{ margin: "6px 0" }}>{p.title}</h3>
                  <p className="muted" style={{ margin: 0, fontSize: 13.5 }}>{p.ex}…</p>
                </Link>
              ))}
            </div>
            <p style={{ textAlign: "center", marginTop: 18 }}><Link href="/media" className="btn">メディアを見る</Link></p>
          </div>
        </section>

        <Intro />

        <section id="plans" className="section" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <p className="label"><b>07</b> Plans</p>
            <h2>4つのプラン</h2>
            <div className="grid plans" style={{ alignItems: "stretch" }}>
              <div className="card flat">
                <p className="en">Free</p>
                <h3 style={{ margin: "4px 0" }}>無料</h3>
                <p className="price" style={{ fontSize: 34 }}>0円</p>
                <p className="muted">まずは雰囲気を知りたい人へ。イベントや最新情報が届きます。<br /><b>つっちーのラジオ</b>も聞けます。瞑想のこと、瞑想を通じた自分との向き合い方、感情の捉え方や手放し方を話しています。</p>
                <p className="muted" style={{ fontSize: 13 }}>瞑想タイマーは登録なしで使えます。名前とメールだけの無料登録で、メディアの記事が全部読めて、つっちーAIに瞑想の質問もできて、記録と竜も残せます。</p>
                <a href="/try" className="btn small">無料で瞑想する</a>
                <a href={SITE.freeOpenchat} target="_blank" rel="noreferrer" className="btn small ghost" style={{ marginTop: 8 }}>オープンチャットに参加</a>
              </div>
              <div className="card" style={{ border: "1px solid var(--gold)" }}>
                <p className="en">Member</p>
                <h3 style={{ margin: "4px 0" }}>くう会員</h3>
                {campaign ? (<>
                  <p className="price" style={{ fontSize: 34 }}><s style={{ fontSize: 18, color: "var(--sub)", marginRight: 8 }}>{yen(SITE.monthly)}／月</s>0円</p>
                  <p className="muted"><b style={{ color: "var(--gold)" }}>12/31まで、会員の機能がぜんぶ無料。</b>名前とメールの登録だけで使えます。1/1からは月額{yen(SITE.monthly)}（税込）です。</p>
                  <a href="/join-free" className="btn">無料ではじめる</a>
                </>) : (<>
                <p className="price" style={{ fontSize: 34 }}><span className="tag gold" style={{ fontSize: 12, verticalAlign: "middle", marginRight: 8 }}>期間限定</span>{yen(SITE.monthly)}<small>／月（税込）</small></p>
                <p className="muted"><b style={{ color: "var(--gold)" }}>最初の1ヶ月は無料。</b>2ヶ月目から1日あたり約{Math.round(SITE.monthly / 30)}円。毎日、静けさにもどる習慣をつくりたい人へ。会費の一部は寄付にあてます。</p>
                <a href={joinHref()} className="btn">初月無料ではじめる</a>
                </>)}
              </div>
              <div className="card">
                <p className="en">Video course</p>
                <h3 style={{ margin: "4px 0" }}>瞑想 動画講座I</h3>
                <p className="price" style={{ fontSize: 34 }}>{yen(SITE.course)}<small>（税別）／税込 {yen(SITE.courseTaxIn)}</small></p>
                <p className="muted">全{SITE.lessonsCount}回の動画と資料で、思考と視座をひろげる瞑想を体系的に学びたい人へ。くり返し見られます。</p>
                <Link href="/course" className="btn ghost">くわしく見る</Link>
              </div>
              <div className="card" style={{ background: "linear-gradient(160deg,#0f1c3a,#24427e)", color: "#fff", border: "1px solid rgba(255,255,255,.2)" }}>
                <p className="en" style={{ color: "#bcd8f7" }}>Accompany</p>
                <h3 style={{ margin: "4px 0", color: "#fff" }}>伴走プラン</h3>
                <p className="price" style={{ fontSize: 34, color: "#fff" }}>{yen(SITE.bansou)}<small style={{ color: "rgba(230,240,255,.8)" }}>／{SITE.bansouMonths}ヶ月（税別）</small></p>
                <p style={{ color: "rgba(230,240,255,.85)", fontSize: 13.5 }}>つっちーと月{SITE.bansouPerMonth}回のオンラインで、本気で変わりたい人へ。会員の機能と動画講座もすべて込み。{SITE.bansouMonths}ヶ月後からは月額{yen(SITE.monthly)}に。</p>
                <Link href="/bansou" className="btn" style={{ background: "#fff", color: "#0f1c3a", borderColor: "#fff" }}>くわしく見る</Link>
              </div>
            </div>
            <div className="card" style={{ marginTop: 18, overflowX: "auto" }}>
              <table>
                <thead><tr><th></th><th style={{ textAlign: "center" }}>無料</th><th style={{ textAlign: "center" }}>会員</th><th style={{ textAlign: "center" }}>動画講座</th><th style={{ textAlign: "center" }}>伴走</th></tr></thead>
                <tbody>
                  {compare.map(([t, f, m, v, b]) => (
                    <tr key={t}><td>{t}</td>
                      <td style={{ textAlign: "center", fontSize: 18, color: f ? "var(--gold)" : "var(--sub)" }}>{f ? "○" : "—"}</td>
                      <td style={{ textAlign: "center", fontSize: 18, color: m ? "var(--gold)" : "var(--sub)" }}>{m ? "○" : "—"}</td>
                      <td style={{ textAlign: "center", fontSize: 18, color: v ? "var(--gold)" : "var(--sub)" }}>{v ? "○" : "—"}</td>
                      <td style={{ textAlign: "center", fontSize: 18, color: b ? "var(--gold)" : "var(--sub)" }}>{b ? "○" : "—"}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 20 }}>
          <div className="narrow" style={{ textAlign: "center" }}>
            <p className="label" style={{ justifyContent: "center" }}><b>08</b> Price</p>
            <div className="card" style={{ padding: "44px 26px" }}>
              <p className="en">Monthly membership</p>
              {campaign ? (<>
                <p className="price"><s style={{ fontSize: 20, color: "var(--sub)", marginRight: 10 }}>{yen(SITE.monthly)}／月</s>0円</p>
                <p style={{ margin: "4px 0 10px" }}><span className="tag gold" style={{ fontSize: 13, padding: "4px 14px" }}>12/31まで ぜんぶ無料</span></p>
                <p className="muted">名前とメールの登録だけで、会員の機能がすべて使えます。1/1からは月額{yen(SITE.monthly)}（税込）。続けるかどうかは、そのとき決めればOKです。</p>
              </>) : (<>
              <p className="price"><span className="tag gold" style={{ fontSize: 12, verticalAlign: "middle", marginRight: 8 }}>期間限定</span>{yen(SITE.monthly)}<small>／月（税込）</small></p>
              <p style={{ margin: "4px 0 10px" }}><span className="tag gold" style={{ fontSize: 13, padding: "4px 14px" }}>最初の1ヶ月は無料</span></p>
              <p className="muted">2ヶ月目から月額{yen(SITE.monthly)}（税込）。無料の間に退会すれば、お金は一切かかりません。</p>
              </>)}
              <p className="muted">毎日の瞑想・一緒に瞑想・メディア・音声・月1思想講座・つっちーAI質問・LINE連動<br />すべて込み</p>
              <div className="spacer" />
              <a href={campaign ? "/join-free" : joinHref()} className="btn gold">{campaign ? "無料ではじめる" : "初月無料ではじめる"}</a>
              <div style={{ marginTop: 22, padding: "16px 18px", borderRadius: 14, background: "rgba(255,255,255,.55)", border: "1px solid var(--line)", textAlign: "left" }}>
                <p className="label" style={{ marginBottom: 4 }}>Give</p>
                <p style={{ margin: 0, fontSize: 14 }}>会費の一部は、寄付にあてています。<br /><span className="muted">あなたが静けさにもどる時間が、だれかの支えにもつながります。</span></p>
              </div>
              <p className="muted" style={{ marginTop: 18, fontSize: 12.5 }}>退会はマイページからいつでも。退会すると会員ページは見られなくなります。</p>
            </div>
            <p style={{ marginTop: 34 }}><Link href="/course">もっと深めたい方へ　瞑想 動画講座I（全{SITE.lessonsCount}回）</Link></p>
          </div>
        </section>

        <section id="bansou" className="section" style={{ paddingTop: 20 }}>
          <div className="narrow">
            <p className="label"><b>09</b> Accompany</p>
            <h2>伴走プラン</h2>
            <p>ひとりで続けるより、確実に変わりたい人へ。<br />{SITE.bansouMonths}ヶ月間、つっちーが月{SITE.bansouPerMonth}回オンラインでとなりを走ります。</p>
            <div className="flow" style={{ marginTop: 20, gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))" }}>
              <div><h3>手放す</h3><p className="muted">いま頭の中にあるものを一緒に整理。あなたに合う瞑想のやり方を決めます。</p></div>
              <div><h3>入れる</h3><p className="muted">動画講座と思想講座で、新しい考え方と価値基準を入れていきます。</p></div>
              <div><h3>変わる</h3><p className="muted">毎回のオンラインで、日々の選び方・行動がどう変わったかを一緒に確かめます。</p></div>
            </div>
            <div className="card" style={{ marginTop: 20 }}>
              <table>
                <tbody>
                  <tr><th>期間</th><td>{SITE.bansouMonths}ヶ月</td></tr>
                  <tr><th>オンライン</th><td>月{SITE.bansouPerMonth}回 × {SITE.bansouMonths}ヶ月（計{SITE.bansouPerMonth * SITE.bansouMonths}回）</td></tr>
                  <tr><th>込みのもの</th><td>くう会員のすべての機能／瞑想 動画講座I（全{SITE.lessonsCount}回・資料つき）</td></tr>
                  <tr><th>料金</th><td><b>{yen(SITE.bansou)}</b>（税別）／税込 {yen(SITE.bansouTaxIn)}</td></tr>
                  <tr><th>{SITE.bansouMonths}ヶ月のあと</th><td>くう会員として、月額 {yen(SITE.monthly)}（税込）で続けられます</td></tr>
                </tbody>
              </table>
              <div style={{ textAlign: "center", marginTop: 20 }}>
                <Link href="/apply?plan=bansou" className="btn gold">伴走プランを申し込む</Link>
                <p className="muted" style={{ marginTop: 10, fontSize: 12.5 }}><Link href="/bansou">くわしい内容はこちら</Link>　／　カード（一括・6回分割）・銀行振込が選べます。</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer><a href={SITE.freeOpenchat} target="_blank" rel="noreferrer">無料オープンチャット（イベント・最新情報）</a><br /><Link href="/tokushoho">特定商取引法に基づく表記</Link><br /><br />© {SITE.en}</footer>
    </>
  );
}
