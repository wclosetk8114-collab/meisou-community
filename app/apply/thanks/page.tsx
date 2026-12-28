import PublicHeader from "@/components/PublicHeader";
import { SITE, yen } from "@/lib/site";
import { PLAN_NAME, methodLabel, payLinkOf, bankInfo, planPrice, type Plan, type Method } from "@/lib/apply";

export const dynamic = "force-dynamic";
export const metadata = { title: `お申し込みありがとうございます｜${SITE.name}`, robots: { index: false } };

export default async function Thanks({ searchParams }: { searchParams: Promise<{ plan?: string; method?: string; m?: string }> }) {
  const sp = await searchParams;
  const plan: Plan = sp.plan === "bansou" ? "bansou" : "course";
  const method = (["card", "split", "bank"].includes(String(sp.method)) ? sp.method : "card") as Method;
  const link = payLinkOf(plan, method);
  const bank = bankInfo();
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "48px 20px 80px" }}>
        <p className="en" style={{ textAlign: "center" }}>Thank you</p>
        <h1 style={{ textAlign: "center", fontSize: "clamp(22px,4vw,30px)" }}>お申し込みありがとうございます</h1>
        <p className="muted" style={{ textAlign: "center" }}>
          {PLAN_NAME[plan]}・{methodLabel(plan, method)}<br />
          {sp.m === "1" ? "ご入力のメールアドレスに、同じ内容をお送りしました。" : "この画面の内容を控えておいてください。"}
        </p>
        {method === "bank" ? (
          <div className="card" style={{ marginTop: 20 }}>
            <p className="label"><b>お振込先</b></p>
            <p style={{ whiteSpace: "pre-wrap", margin: "0 0 12px" }}>{bank || "振込先は、担当よりあらためてご連絡します。"}</p>
            <ul className="muted" style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9, fontSize: 14 }}>
              <li>金額：{yen(planPrice(plan))}（税込）</li>
              <li>振込手数料はご負担ください</li>
              <li>お申し込みから7日以内にお振込みください</li>
              <li>ご入金を確認したら、ログイン方法をメールでお送りします</li>
            </ul>
          </div>
        ) : (
          <div className="card" style={{ marginTop: 20, textAlign: "center" }}>
            <p style={{ marginTop: 0 }}>下のボタンから、お支払いに進んでください。<br />終わると、そのままアカウント登録の画面に進みます。</p>
            <a href={link} className="btn gold" style={{ width: "100%", padding: "18px 24px", fontSize: 17 }}>お支払いに進む</a>
          </div>
        )}
        {plan === "bansou" && (
          <div className="card flat" style={{ marginTop: 16 }}>
            <p className="label"><b>このあと</b></p>
            <p style={{ margin: 0 }}>お支払いのあと、くう公式LINEに「伴走」と送ってください。初回オンラインの日程を決めます。</p>
            <a href={SITE.line} target="_blank" rel="noreferrer" className="btn ghost small" style={{ marginTop: 12 }}>くう公式LINEをひらく</a>
          </div>
        )}
      </main>
    </>
  );
}
