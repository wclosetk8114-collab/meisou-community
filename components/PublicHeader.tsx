import Link from "next/link";
import Logo from "./Logo";
export default function PublicHeader({ dark = false }: { dark?: boolean }) {
  return (
    <header className={`hdr ${dark ? "dark" : ""}`}>
      <div className="wrap">
        <Logo light={dark} />
        <nav className="nav">
          <Link href="/#kyojigen" className="pc">虚次元とは</Link>
          <Link href="/media">メディア</Link>
          <Link href="/challenge" style={{ color: "#c08a2e", fontWeight: 600 }}>瞑想チャレンジ</Link>
          <Link href="/try" className="pc">無料で瞑想</Link>
          <Link href="/course" className="pc">動画講座</Link>
          <Link href="/bansou" className="pc">伴走プラン</Link>
          <Link href="/login">ログイン</Link>
        </nav>
      </div>
    </header>
  );
}
