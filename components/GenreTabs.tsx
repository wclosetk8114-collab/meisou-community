import Link from "next/link";
import { GENRES } from "@/lib/genre";

// ジャンルで絞りこむボタン（記事があるジャンルだけ出す）
export default function GenreTabs({ base, current, counts }: { base: string; current: string; counts: Record<string, number> }) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const chip = (href: string, label: string, n: number, on: boolean) => (
    <Link key={href} href={href} className={`tag ${on ? "gold" : ""}`} style={{ textDecoration: "none", padding: "6px 14px", fontSize: 13, fontWeight: on ? 700 : 400 }}>
      {label} <span style={{ opacity: 0.6 }}>{n}</span>
    </Link>
  );
  return (
    <div className="row" style={{ margin: "14px 0 4px", gap: 8 }}>
      {chip(base, "すべて", total, !current)}
      {GENRES.filter((g) => counts[g.key]).map((g) => chip(`${base}?g=${g.key}`, g.label, counts[g.key], current === g.key))}
    </div>
  );
}
