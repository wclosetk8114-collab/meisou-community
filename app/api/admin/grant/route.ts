import { grantPlan } from "@/lib/grant";

export const dynamic = "force-dynamic";

// GET /api/admin/grant?key=RICHMENU_KEY&email=...&plan=course|bansou&name=...
export async function GET(req: Request) {
  const u = new URL(req.url);
  if (!process.env.RICHMENU_KEY || u.searchParams.get("key") !== process.env.RICHMENU_KEY) return new Response("not found", { status: 404 });
  const plan = u.searchParams.get("plan") === "bansou" ? "bansou" : "course";
  const r = await grantPlan(u.searchParams.get("email") || "", plan, u.searchParams.get("name") || undefined);
  return Response.json({ ...r, tempPass: r.tempPass ? "（本人にメール済み／未送信ならLINEの管理コマンドで確認）" : "" });
}
