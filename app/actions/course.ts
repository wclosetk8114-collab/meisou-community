"use server";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { one, q } from "@/lib/db";
import { currentMember, startSession } from "@/lib/auth";
import { getPaidSession, markClaimed } from "@/lib/stripe";
import { SITE } from "@/lib/site";

/** 動画講座の決済が終わった人を、講座を見られる状態にする（新規登録・ログイン・ログイン中のどれでもOK） */
export async function claimCourse(fd: FormData) {
  const sid = String(fd.get("session_id") || "").trim();
  const how = String(fd.get("how") || "new");
  const plan = String(fd.get("plan") || "course") === "bansou" ? "bansou" : "course";
  const min = plan === "bansou" ? SITE.bansou : SITE.course;
  const back = `/${plan}/welcome?session_id=${encodeURIComponent(sid)}`;
  const fail = (msg: string) => redirect(`${back}&e=${encodeURIComponent(msg)}`);

  const paid = await getPaidSession(sid);
  const okOnce = !!paid && paid.mode === "payment" && paid.amount >= min;
  const okSplit = !!paid && plan === "bansou" && paid.mode === "subscription" && paid.amount === SITE.bansouInstallAmount;
  if (!okOnce && !okSplit) fail("決済を確認できませんでした");
  if (paid!.claimed) redirect("/login");

  const grant = async (id: string) => {
    await q("update meisou.members set course_access=true where id=$1", [id]);
    // 伴走プラン：会員機能もすべて使えるようにする
    if (plan === "bansou") await q("update meisou.members set status='active', canceled_at=null where id=$1 and status in ('free','canceled')", [id]);
    await markClaimed(paid!.id, id);
    await startSession(id);
    redirect(plan === "bansou" ? "/bansou/start" : "/app/course");
  };

  const me = await currentMember();
  if (me && how === "me") return grant(me.id);

  const email = String(fd.get("email") || "").trim().toLowerCase();
  const password = String(fd.get("password") || "");
  if (!email || !password) fail("メールアドレスとパスワードを入れてください");

  if (how === "login") {
    const m = await one<{ id: string; password_hash: string }>("select id,password_hash from meisou.members where email=$1", [email]);
    if (!m || !(await bcrypt.compare(password, m.password_hash))) fail("メールアドレスかパスワードがちがいます");
    return grant(m!.id);
  }

  const name = String(fd.get("name") || "").trim().slice(0, 30);
  if (!name) fail("お名前を入れてください");
  if (password.length < 8) fail("パスワードは8文字以上にしてください");
  const exists = await one("select id from meisou.members where email=$1", [email]);
  if (exists) fail("このメールアドレスはもう登録されています。下の「登録済みの方」からログインしてください");
  const hash = await bcrypt.hash(password, 10);
  const m = await one<{ id: string }>("insert into meisou.members (email,password_hash,name,status) values ($1,$2,$3,'free') returning id", [email, hash, name]);
  return grant(m!.id);
}
