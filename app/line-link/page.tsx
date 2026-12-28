import PublicHeader from "@/components/PublicHeader";
import { readLinkToken } from "@/lib/linelink";
import { linkByLogin, linkBySignup } from "@/app/actions/linelink";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = { title: "LINEと会員サイトをつなぐ｜くう（KUU）", robots: { index: false } };

export default async function LineLinkPage({ searchParams }: { searchParams: Promise<{ t?: string; e?: string; e2?: string; expired?: string }> }) {
  const { t = "", e, e2, expired } = await searchParams;
  const ok = !expired && !!readLinkToken(t);
  return (
    <>
      <PublicHeader />
      <main className="narrow" style={{ padding: "40px 16px" }}>
        <p className="en">LINE CONNECT</p>
        <h1 style={{ fontSize: 26 }}>くう公式LINEと会員サイトをつなぐ</h1>
        {!ok ? (
          <div className="card">
            <p style={{ marginTop: 0 }}>このリンクは期限が切れています（30分有効）。</p>
            <p className="muted">くう公式LINEで「<b>連携</b>」と送ると、新しいリンクが届きます。</p>
            <a href={SITE.line} target="_blank" rel="noreferrer" className="btn small" style={{ background: "#06c755", borderColor: "#06c755" }}>くう公式LINEを開く</a>
          </div>
        ) : (
          <>
            <p className="muted">つなぐと、LINEで瞑想の記録・質問・毎朝7時のお知らせが使えるようになります。</p>
            <div className="card" id="login">
              <h3 style={{ marginTop: 0 }}>会員の方：ログインしてつなぐ</h3>
              <p className="muted" style={{ marginTop: 0 }}>無料登録の方もこちら。</p>
              {e && <p className="err">{e}</p>}
              <form action={linkByLogin}>
                <input type="hidden" name="t" value={t} />
                <label>メールアドレス</label>
                <input name="email" type="email" required autoComplete="email" />
                <label>パスワード</label>
                <input name="password" type="password" required autoComplete="current-password" />
                <div className="spacer" />
                <button className="btn" style={{ width: "100%" }}>ログインしてLINEとつなぐ</button>
              </form>
              <p className="muted" style={{ marginTop: 14, fontSize: 13 }}>パスワードを忘れたら、このトークで「パスワード」と送ってください。</p>
            </div>
            <div className="card" id="signup" style={{ marginTop: 16 }}>
              <h3 style={{ marginTop: 0 }}>はじめての方：無料登録してつなぐ</h3>
              <p className="muted" style={{ marginTop: 0 }}>お金はかかりません。瞑想の記録・育つ竜・記事の全文が使えます。</p>
              {e2 && <p className="err">{e2}</p>}
              <form action={linkBySignup}>
                <input type="hidden" name="t" value={t} />
                <label>お名前（ニックネームでOK）</label>
                <input name="name" required maxLength={30} />
                <label>メールアドレス</label>
                <input name="email" type="email" required autoComplete="email" />
                <label>パスワード（8文字以上）</label>
                <input name="password" type="password" required minLength={8} autoComplete="new-password" />
                <div className="spacer" />
                <button className="btn gold" style={{ width: "100%" }}>無料登録してLINEとつなぐ</button>
              </form>
            </div>
            <p className="muted" style={{ marginTop: 18, fontSize: 13 }}>あとでつなぐこともできます。そのときは、くう公式LINEで「連携」と送ってください。</p>
          </>
        )}
      </main>
    </>
  );
}
