import Link from "next/link";
import { SITE } from "@/lib/site";
import PublicHeader from "@/components/PublicHeader";
import { login } from "../actions/auth";
import { joinHref } from "@/lib/site";

export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "48px 16px" }}>
        <div className="card">
          <p className="en">MEMBER LOGIN</p>
          <h1 style={{ fontSize: 26 }}>ログイン</h1>
          {e && <p className="err">{e}</p>}
          <form action={login}>
            <label>メールアドレス</label>
            <input name="email" type="email" required autoComplete="email" />
            <label>パスワード</label>
            <input name="password" type="password" required autoComplete="current-password" />
            <div className="spacer" />
            <button className="btn" style={{ width: "100%" }}>ログインする</button>
          </form>
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <p className="en">FREE</p>
          <h2 style={{ fontSize: 20, margin: "4px 0 8px" }}>はじめての方は、無料登録から</h2>
          <p className="muted" style={{ margin: "0 0 14px" }}>お名前とメールアドレスだけ。瞑想の記録・育つ竜・記事の全文が使えるようになります。</p>
          <Link href="/join-free" className="btn gold" style={{ width: "100%" }}>無料で登録する</Link>
          <p className="muted" style={{ marginTop: 14 }}>
            有料会員になる方は <a href={joinHref()}>こちら</a>　／　パスワードを忘れたら<a href={SITE.line} target="_blank" rel="noreferrer">くう公式LINE</a>へ
          </p>
        </div>
      </main>
    </>
  );
}
