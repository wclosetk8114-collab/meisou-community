import { q } from "@/lib/db";
import { NEW_POSTS } from "@/lib/posts-add-202612";

export const dynamic = "force-dynamic";

// GET /api/admin/add-posts?key=RICHMENU_KEY  同じタイトルがあれば入れない
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key");
  if (!process.env.RICHMENU_KEY || key !== process.env.RICHMENU_KEY) return new Response("not found", { status: 404 });
  const added: string[] = [];
  // 新しい順に並ぶので、リストの先頭が一番上に来るよう逆順に1秒ずつずらして入れる
  const list = [...NEW_POSTS].reverse();
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const ex = await q("select 1 from meisou.posts where title=$1", [p.title]);
    if (ex.length) continue;
    await q("insert into meisou.posts (kind,title,body,published,created_at) values ('article',$1,$2,true, now() + ($3 || ' seconds')::interval)", [p.title, p.body, String(i)]);
    added.push(p.title);
  }
  return Response.json({ added: added.length, titles: added });
}
