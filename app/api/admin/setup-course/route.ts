import { q } from "@/lib/db";
import { LESSONS } from "@/lib/course";

export const dynamic = "force-dynamic";

// GET /api/admin/setup-course?key=RICHMENU_KEY  動画講座の各回（タイトル・説明・動画・資料）をまとめて入れる
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key");
  if (!process.env.RICHMENU_KEY || key !== process.env.RICHMENU_KEY) return new Response("not found", { status: 404 });
  await q("alter table meisou.members add column if not exists course_session_id text");
  const done: number[] = [];
  for (const l of LESSONS) {
    const r = await q("update meisou.lessons set title=$1, description=$2, video_url=$3, materials=$4 where no=$5 returning no",
      [l.title, l.desc, l.video, JSON.stringify(l.materials), l.no]);
    if (!r.length) await q("insert into meisou.lessons (no,title,description,video_url,materials) values ($1,$2,$3,$4,$5)",
      [l.no, l.title, l.desc, l.video, JSON.stringify(l.materials)]);
    done.push(l.no);
  }
  return Response.json({ ok: true, lessons: done });
}
