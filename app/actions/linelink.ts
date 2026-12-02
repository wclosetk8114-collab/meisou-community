"use server";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { one, q } from "@/lib/db";
import { startSession } from "@/lib/auth";
import { readLinkToken } from "@/lib/linelink";
import { push } from "@/lib/line";
import { SITE } from "@/lib/site";

const DONE_MSG = (name: string) => `${name}さん、会員サイトとつながりました。\n\n・「瞑想した」と送る → 今日の瞑想を記録（竜も育ちます）\n・「竜」と送る → 竜のようすを見る\n・「記録」と送る → 続いた日数を確認\n・「質問 〜」と送る → つっちーAIが答えます\n・毎朝7時、瞑想のお知らせと竜のようすが届きます\n\n下のメニューからも使えます。\n${SITE.url}/app/meditate`;

async function attach(uid: string, memberId: string, name: string) {
  await q("update meisou.members set line_user_id=null where line_user_id=$1 and id<>$2", [uid, memberId]);
  await q("update meisou.members set line_user_id=$1, line_link_code=null, line_code_expires=null where id=$2", [uid, memberId]);
  await push(uid, DONE_MSG(name));
}

/** すでに会員（有料・無料）の人：メールとパスワードでLINEとつなぐ */
export async function linkByLogin(fd: FormData) {
  const t = String(fd.get("t") || "");
  const back = (e: string) => redirect(`/line-link?t=${encodeURIComponent(t)}&e=${encodeURIComponent(e)}#login`);
  const uid = readLinkToken(t);
  if (!uid) redirect("/line-link?expired=1");
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const password = String(fd.get("password") || "");
  const m = await one<{ id: string; name: string; password_hash: string; status: string; is_admin: boolean }>(
    "select id, name, password_hash, status, is_admin from meisou.members where email=$1", [email]);
  if (!m || !(await bcrypt.compare(password, m.password_hash))) back("メールアドレスかパスワードがちがいます");
  if (m!.status !== "active" && m!.status !== "free" && !m!.is_admin) back("退会済みのアカウントです。また始めるときはトップページからどうぞ");
  await attach(uid!, m!.id, m!.name);
  await startSession(m!.id);
  redirect("/line-link/done");
}

/** まだ登録していない人：無料登録して、そのままLINEとつなぐ */
export async function linkBySignup(fd: FormData) {
  const t = String(fd.get("t") || "");
  const back = (e: string) => redirect(`/line-link?t=${encodeURIComponent(t)}&e2=${encodeURIComponent(e)}#signup`);
  const uid = readLinkToken(t);
  if (!uid) redirect("/line-link?expired=1");
  const name = String(fd.get("name") || "").trim().slice(0, 30);
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const password = String(fd.get("password") || "");
  if (!name || !email || !password) back("すべて入力してください");
  if (password.length < 8) back("パスワードは8文字以上にしてください");
  const exists = await one("select id from meisou.members where email=$1", [email]);
  if (exists) back("このメールアドレスはすでに登録されています。上の「ログインしてつなぐ」からどうぞ");
  const m = await one<{ id: string }>(
    "insert into meisou.members (email,password_hash,name,status) values ($1,$2,$3,'free') returning id",
    [email, await bcrypt.hash(password, 10), name]);
  await attach(uid!, m!.id, name);
  await startSession(m!.id);
  redirect("/line-link/done");
}
