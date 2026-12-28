import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import Banner from "@/components/Banner";
import GenreTabs from "@/components/GenreTabs";
import { genreOf, genreLabel } from "@/lib/genre";
import { q } from "@/lib/db";
import { SITE, freeCampaign } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = { title: `メディア｜${SITE.name}`, description: "瞑想と思想の記事、つっちーのラジオのまとめ。無料登録で全部読めます。" };

export default async function PublicMedia({ searchParams }: { searchParams: Promise<{ g?: string }> }) {
  const g = (await searchParams).g || "";
  const all = await q<any>("select id,kind,title,image_url,left(body,90) ex,to_char(created_at at time zone 'Asia/Tokyo','YYYY.MM.DD') d from meisou.posts where kind in ('article','radio') and published order by created_at desc").catch(() => []);
  const counts: Record<string, number> = {};
  for (const p of all) { p.genre = genreOf(p); counts[p.genre] = (counts[p.genre] || 0) + 1; }
  const posts = g ? all.filter((p: any) => p.genre === g) : all;
  return (
    <>
      <PublicHeader />
      <main className="wrap" style={{ paddingTop: 36, paddingBottom: 60 }}>
        <p className="en">MEDIA</p>
        <h1 style={{ fontSize: 30 }}>メディア</h1>
        <p className="muted">瞑想と思想の記事、つっちーのラジオのまとめ。{freeCampaign() ? "12/31までは、登録なしで全部読めます。" : <>登録なしでも途中まで、<Link href="/join-free">無料登録</Link>で全部読めます。</>}</p>
        <GenreTabs base="/media" current={g} counts={counts} />
        <div className="grid" style={{ marginTop: 18 }}>
          {posts.map((p: any) => (
            <Link key={p.id} href={`/media/${p.id}`} className="card" style={{ textDecoration: "none", color: "inherit" }}>
              <Banner id={p.id} title={p.title} image={p.image_url} small />
              <span className="muted" style={{ display: "block", marginTop: 12 }}><span className="tag gold" style={{ fontSize: 11, marginRight: 8 }}>{genreLabel(p.genre)}</span>{p.d}</span>
              <h3>{p.title}</h3><p className="muted" style={{ margin: 0 }}>{p.ex}…</p>
            </Link>
          ))}
          {posts.length === 0 && <p className="muted">記事はまだありません。</p>}
        </div>
      </main>
    </>
  );
}
