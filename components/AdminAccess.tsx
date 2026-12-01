import { q, one } from "@/lib/db";

const NAMES: Record<string, string> = {
  "/": "トップ（LP）", "/try": "登録なしで瞑想", "/join-free": "無料登録", "/media": "メディア一覧", "/coming-soon": "Coming soon",
  "/login": "ログイン", "/signup": "会員登録", "/course": "動画講座", "/app": "会員ホーム", "/app/meditate": "今日の瞑想",
  "/app/media": "メディア（会員）", "/app/qa": "質問", "/app/together": "一緒に瞑想", "/app/live": "思想講座", "/app/audio": "音声",
  "/app/start": "登録完了", "/app/account": "マイページ",
};
const label = (p: string) => NAMES[p] || (p.startsWith("/media/") || p.startsWith("/app/media/") ? "記事ページ" : p);

export default async function AdminAccess() {
  const jst = "(created_at at time zone 'Asia/Tokyo')";
  const sum = async (days: number) => one<{ pv: string; uu: string }>(
    `select count(*) pv, count(distinct vid) uu from meisou.page_views where ${jst}::date > (now() at time zone 'Asia/Tokyo')::date - $1::int`, [days]);
  const [d1, d7, d30] = await Promise.all([sum(1), sum(7), sum(30)]);
  const daily = await q<{ d: string; pv: string; uu: string }>(
    `select to_char(${jst}::date,'MM/DD') d, count(*) pv, count(distinct vid) uu from meisou.page_views
     where ${jst}::date > (now() at time zone 'Asia/Tokyo')::date - 14 group by ${jst}::date order by ${jst}::date desc`);
  const pages = await q<{ path: string; pv: string; uu: string }>(
    `select case when path like '/media/%' then '/media/*' when path like '/app/media/%' then '/app/media/*' else path end path,
       count(*) pv, count(distinct vid) uu from meisou.page_views where created_at > now() - interval '7 days' group by 1 order by 2 desc limit 15`);
  const refs = await q<{ ref: string; n: string }>(
    `select ref, count(distinct vid) n from meisou.page_views where ref is not null and created_at > now() - interval '7 days' group by ref order by 2 desc limit 10`);
  const signups = await one<{ free: string; paid: string }>(
    `select count(*) filter (where status='free') free, count(*) filter (where status='active') paid from meisou.members where created_at > now() - interval '7 days'`);
  const lp = await one<{ n: string }>(`select count(distinct vid) n from meisou.page_views where path='/' and created_at > now() - interval '7 days'`);
  const maxPv = Math.max(1, ...daily.map((r) => Number(r.pv)));
  const n = (v?: string) => Number(v || 0).toLocaleString("ja-JP");
  const rate = Number(lp?.n || 0) ? Math.round((Number(signups?.free || 0) + Number(signups?.paid || 0)) / Number(lp?.n) * 1000) / 10 : 0;
  return (
    <>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))" }}>
        {[["今日", d1], ["7日間", d7], ["30日間", d30]].map(([t, v]: any) => (
          <div key={t} className="card flat" style={{ textAlign: "center", padding: 18 }}>
            <p className="muted" style={{ margin: 0 }}>{t}</p>
            <div className="num">{n(v?.pv)}</div><span className="muted">PV（見られた回数）</span>
            <p style={{ margin: "6px 0 0" }}><b>{n(v?.uu)}</b> <span className="muted">人（訪れた人）</span></p>
          </div>
        ))}
        <div className="card flat" style={{ textAlign: "center", padding: 18 }}>
          <p className="muted" style={{ margin: 0 }}>7日間の登録</p>
          <div className="num">{n(signups?.free)}</div><span className="muted">無料登録</span>
          <p style={{ margin: "6px 0 0" }}><span className="muted">トップを見た人の</span> <b>{rate}%</b></p>
        </div>
      </div>
      <div className="grid" style={{ marginTop: 18, alignItems: "start" }}>
        <div className="card">
          <h3>毎日のPV（14日）</h3>
          <table><tbody>{daily.map((r) => (
            <tr key={r.d}><td style={{ width: 56 }}>{r.d}</td>
              <td><div style={{ height: 10, borderRadius: 99, background: "#4f86c9", width: `${Math.max(2, Number(r.pv) / maxPv * 100)}%` }} /></td>
              <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>{n(r.pv)} PV<br /><span className="muted">{n(r.uu)}人</span></td></tr>))}
            {daily.length === 0 && <tr><td className="muted">まだ記録がありません（記録は公開した日から始まります）</td></tr>}</tbody></table>
        </div>
        <div>
          <div className="card">
            <h3>よく見られたページ（7日）</h3>
            <table><tbody>{pages.map((r) => (
              <tr key={r.path}><td>{label(r.path)}<br /><span className="muted" style={{ fontSize: 12 }}>{r.path}</span></td><td style={{ textAlign: "right" }}>{n(r.pv)} PV<br /><span className="muted">{n(r.uu)}人</span></td></tr>))}</tbody></table>
          </div>
          <div className="card" style={{ marginTop: 18 }}>
            <h3>どこから来たか（7日）</h3>
            <table><tbody>{refs.map((r) => <tr key={r.ref}><td>{r.ref}</td><td style={{ textAlign: "right" }}>{n(r.n)}人</td></tr>)}
              {refs.length === 0 && <tr><td className="muted">まだありません（直接やLINEアプリから来た人はここに出ません）</td></tr>}</tbody></table>
          </div>
        </div>
      </div>
    </>
  );
}
