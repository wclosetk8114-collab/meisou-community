import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import { SITE } from "@/lib/site";
import { getPaidSession } from "@/lib/stripe";
import { currentMember } from "@/lib/auth";
import { claimCourse } from "../../actions/course";

export const dynamic = "force-dynamic";
export const metadata = { title: `伴走プランの準備｜${SITE.name}`, robots: { index: false } };

export default async function BansouWelcome({ searchParams }: { searchParams: Promise<{ session_id?: string; e?: string }> }) {
  const { session_id = "", e } = await searchParams;
  const paid = await getPaidSession(session_id);
  const ok = !!paid && ((paid.mode === "payment" && paid.amount >= SITE.bansou) || (paid.mode === "subscription" && paid.amount === SITE.bansouInstallAmount));
  const used = ok && !!paid!.claimed;
  const me = await currentMember();
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "48px 20px 80px" }}>
        {!ok ? (
          <div className="card" style={{ textAlign: "center" }}>
            <p className="en">Thank you</p>
            <h1 style={{ fontSize: 24 }}>決済を確認できませんでした</h1>
            <p className="muted">お支払いが終わったあとの画面から開き直してください。うまくいかないときは、<a href={SITE.line} target="_blank" rel="noreferrer">くう公式LINE</a>に「伴走プランを申し込みました」と送ってください。こちらで受講できるようにします。</p>
            <Link href="/login" className="btn ghost noarrow">ログインへ</Link>
          </div>
        ) : used ? (
          <div className="card" style={{ textAlign: "center" }}>
            <p className="en">Welcome</p>
            <h1 style={{ fontSize: 24 }}>登録は済んでいます</h1>
            <p className="muted">登録したメールアドレスとパスワードでログインしてください。初回オンラインの日程は、くう公式LINEで決めます。</p>
            <Link href="/login" className="btn">ログインする</Link>
          </div>
        ) : (
          <>
            <p className="en" style={{ textAlign: "center" }}>Welcome to 伴走プラン</p>
            <h1 style={{ textAlign: "center", fontSize: "clamp(24px,4vw,32px)" }}>お申し込み、ありがとうございます</h1>
            <p className="muted" style={{ textAlign: "center" }}>お支払いが完了しました。まずログイン用のアカウントを作ってください。<br />そのあと、くう公式LINEで初回オンラインの日程を決めます。</p>
            {e && <p className="err">{e}</p>}
            {me && (
              <form action={claimCourse} className="card" style={{ marginTop: 20, textAlign: "center" }}>
                <input type="hidden" name="session_id" value={paid!.id} />
                <input type="hidden" name="plan" value="bansou" />
                <input type="hidden" name="how" value="me" />
                <p style={{ margin: "0 0 12px" }}><b>{me.name}</b> さんとしてログイン中です</p>
                <button className="btn" style={{ width: "100%" }}>このアカウントで伴走をはじめる</button>
              </form>
            )}
            <form action={claimCourse} className="card" style={{ marginTop: 20 }}>
              <input type="hidden" name="session_id" value={paid!.id} />
                <input type="hidden" name="plan" value="bansou" />
              <input type="hidden" name="how" value="new" />
              <p className="label"><b>はじめての方</b></p>
              <h2 style={{ fontSize: 20 }}>アカウントをつくる</h2>
              <label>お名前（ニックネーム可）</label>
              <input name="name" required maxLength={30} defaultValue={paid!.name} />
              <label>メールアドレス</label>
              <input name="email" type="email" required defaultValue={paid!.email} />
              <label>パスワード（8文字以上）</label>
              <input name="password" type="password" required minLength={8} autoComplete="new-password" />
              <div className="spacer" />
              <button className="btn gold" style={{ width: "100%" }}>登録して、次へ</button>
            </form>
            <form action={claimCourse} className="card flat" style={{ marginTop: 16 }}>
              <input type="hidden" name="session_id" value={paid!.id} />
                <input type="hidden" name="plan" value="bansou" />
              <input type="hidden" name="how" value="login" />
              <p className="label"><b>くうに登録済みの方</b></p>
              <p className="muted" style={{ marginTop: 0 }}>いつものメールアドレスとパスワードでログインすると、そのアカウントで伴走プランが使えます。</p>
              <label>メールアドレス</label>
              <input name="email" type="email" required defaultValue={paid!.email} />
              <label>パスワード</label>
              <input name="password" type="password" required autoComplete="current-password" />
              <div className="spacer" />
              <button className="btn ghost" style={{ width: "100%" }}>ログインして、次へ</button>
            </form>
          </>
        )}
      </main>
    </>
  );
}
