import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { SITE } from "@/lib/site";
import { METHODS, PLAN_NAME, planPrice, type Plan } from "@/lib/apply";
import { applyPlan } from "../actions/apply";
import { yen } from "@/lib/site";

export const metadata = { title: `お申し込み｜${SITE.name}`, robots: { index: false } };

export default async function Apply({ searchParams }: { searchParams: Promise<{ plan?: string; e?: string }> }) {
  const sp = await searchParams;
  const plan: Plan = sp.plan === "bansou" ? "bansou" : "course";
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "48px 20px 80px" }}>
        <p className="en">APPLY</p>
        <h1 style={{ fontSize: 26 }}>{PLAN_NAME[plan]} のお申し込み</h1>
        <p className="muted">お申し込みのあと、入力したメールアドレスに、お支払いのリンクまたは振込先をお送りします。</p>
        {sp.e && <p className="err">{sp.e}</p>}
        <form action={applyPlan} className="card" style={{ marginTop: 18 }}>
          <input type="hidden" name="plan" value={plan} />
          <label>お名前</label>
          <input name="name" required maxLength={40} />
          <label>メールアドレス</label>
          <input name="email" type="email" required />
          <label>お支払い方法</label>
          <div style={{ display: "grid", gap: 10, marginTop: 6 }}>
            {METHODS[plan].map((m, i) => (
              <label key={m.key} className="card flat" style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "14px 16px", cursor: "pointer", margin: 0 }}>
                <input type="radio" name="method" value={m.key} defaultChecked={i === 0} style={{ width: "auto", marginTop: 5 }} />
                <span><b>{m.label}</b><br /><span className="muted" style={{ fontSize: 13 }}>{m.note}</span></span>
              </label>
            ))}
          </div>
          <label style={{ marginTop: 16 }}>ひとこと（任意）</label>
          <textarea name="memo" maxLength={500} placeholder={plan === "bansou" ? "いまの悩みや、伴走で変わりたいことなど" : "質問などあれば"} style={{ minHeight: 80 }} />
          <div className="spacer" />
          <button className="btn gold" style={{ width: "100%", padding: "18px 24px", fontSize: 17 }}>申し込む（{yen(planPrice(plan))}・税込）</button>
          <p className="muted" style={{ fontSize: 12.5, marginTop: 12 }}>お申し込みで、<Link href="/tokushoho">特定商取引法に基づく表記</Link>の内容に同意したものとします。</p>
        </form>
      </main>
    </>
  );
}
