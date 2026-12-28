import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { q } from "@/lib/db";
import Banner from "@/components/Banner";
import GenreTabs from "@/components/GenreTabs";
import { genreOf, genreLabel } from "@/lib/genre";

export default async function Media({ searchParams }: { searchParams: Promise<{ g?: string }> }) {
  await requireUser();
  const g = (await searchParams).g || "";
  const all = await q<any>("select id,kind,title,image_url,left(body,90) ex,to_char(created_at at time zone 'Asia/Tokyo','YYYY.MM.DD') d from meisou.posts where kind in ('article','radio') and published order by created_at desc");
  const counts: Record<string, number> = {};
  for (const p of all) { p.genre = genreOf(p); counts[p.genre] = (counts[p.genre] || 0) + 1; }
  const posts = g ? all.filter((p: any) => p.genre === g) : all;
  return (
    <>
      <p className="en">MEDIA</p>
      <h1 style={{ fontSize: 28 }}>メディア</h1>
      <p className="muted">瞑想と思想の記事です。つっちーのラジオも、音声とまとめ記事で。</p>
      <GenreTabs base="/app/media" current={g} counts={counts} />
      <div className="grid">
        {posts.map((p: any) => (
          <Link key={p.id} href={`/app/media/${p.id}`} className="card" style={{ textDecoration: "none", color: "inherit" }}>
            <Banner id={p.id} title={p.title} image={p.image_url} small />
            <span className="muted" style={{ display: "block", marginTop: 12 }}><span className="tag gold" style={{ fontSize: 11, marginRight: 8 }}>{genreLabel(p.genre)}</span>{p.d}</span><h3>{p.title}</h3><p className="muted" style={{ margin: 0 }}>{p.ex}…</p>
          </Link>
        ))}
        {posts.length === 0 && <p className="muted">記事はまだありません。</p>}
      </div>
    </>
  );
}
