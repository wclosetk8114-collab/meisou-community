"use server";
import { redirect } from "next/navigation";
import { q } from "@/lib/db";
import { push } from "@/lib/line";
import { sendMail } from "@/lib/mail";
import { SITE } from "@/lib/site";
import { applyMailText, methodLabel, PLAN_NAME, METHODS, type Plan, type Method } from "@/lib/apply";

/** 動画講座・伴走プランの申し込み：本人にメール（支払いリンク or 振込先）、運営にお知らせ */
export async function applyPlan(fd: FormData) {
  const plan: Plan = String(fd.get("plan")) === "bansou" ? "bansou" : "course";
  const name = String(fd.get("name") || "").trim().slice(0, 40);
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const memo = String(fd.get("memo") || "").trim().slice(0, 500);
  const method = String(fd.get("method") || "") as Method;
  const fail = (e: string) => redirect(`/apply?plan=${plan}&e=${encodeURIComponent(e)}`);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) fail("お名前とメールアドレスを入れてください");
  if (!METHODS[plan].some((x) => x.key === method)) fail("お支払い方法を選んでください");

  const mailed = await sendMail(email, `【くう】${PLAN_NAME[plan]} お申し込みありがとうございます`, applyMailText(plan, method, name));

  // 運営へのお知らせ（メール＋LINE）
  const note = `【申し込み】${PLAN_NAME[plan]}\nお名前：${name}\nメール：${email}\n支払い：${methodLabel(plan, method)}${memo ? `\nひとこと：${memo}` : ""}\n本人へのメール：${mailed ? "送信済み" : "未送信（メール設定がまだ）"}`;
  const admins = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim()).filter(Boolean);
  for (const a of admins) await sendMail(a, `【くう】申し込み：${PLAN_NAME[plan]}（${name}さん）`, note);
  const lines = await q<{ line_user_id: string }>("select line_user_id from meisou.members where is_admin and line_user_id is not null").catch(() => []);
  for (const l of lines) await push(l.line_user_id, note).catch(() => null);

  redirect(`/apply/thanks?plan=${plan}&method=${method}&m=${mailed ? 1 : 0}`);
}
