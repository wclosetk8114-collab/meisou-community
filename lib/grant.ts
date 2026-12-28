import bcrypt from "bcryptjs";
import crypto from "crypto";
import { one, q } from "./db";
import { sendMail } from "./mail";
import { SITE } from "./site";

export type GrantPlan = "course" | "bansou";
const PLAN_JA: Record<GrantPlan, string> = { course: "瞑想 動画講座I", bansou: `伴走プラン（${SITE.bansouMonths}ヶ月）` };

/** 銀行振込の入金を確認した人を、講座／伴走プランを使える状態にする。アカウントがなければ作ってメールでお知らせ */
export async function grantPlan(email: string, plan: GrantPlan, name?: string) {
  email = email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, msg: "メールアドレスの形がちがいます" };
  let m = await one<{ id: string; name: string }>("select id, name from meisou.members where email=$1", [email]);
  let tempPass = "";
  if (!m) {
    tempPass = crypto.randomBytes(6).toString("base64url").slice(0, 10);
    const hash = await bcrypt.hash(tempPass, 10);
    m = await one<{ id: string; name: string }>(
      "insert into meisou.members (email,password_hash,name,status) values ($1,$2,$3,'free') returning id, name",
      [email, hash, (name || email.split("@")[0]).slice(0, 30)]);
  }
  await q("update meisou.members set course_access=true where id=$1", [m!.id]);
  if (plan === "bansou") await q("update meisou.members set status='active', canceled_at=null where id=$1 and status in ('free','canceled')", [m!.id]);

  const login = tempPass
    ? `■ ログイン方法\nログインページ：${SITE.url}/login\nメールアドレス：${email}\nはじめのパスワード：${tempPass}\n（ログインしたら、マイページでパスワードを変えられます）`
    : `■ ログイン方法\nいつものメールアドレスとパスワードでログインしてください。\n${SITE.url}/login`;
  const next = plan === "bansou"
    ? "■ このあと\nくう公式LINEに「伴走」と送ってください。初回オンラインの日程を決めましょう。\n" + SITE.line
    : `■ 講座のページ\n${SITE.url}/app/course`;
  const mailed = await sendMail(email, `【くう】ご入金を確認しました（${PLAN_JA[plan]}）`,
    `${m!.name} さん\n\nご入金を確認しました。ありがとうございます。\n「${PLAN_JA[plan]}」がご利用いただけるようになりました。\n\n${login}\n\n${next}\n\nくう（KUU）つっちー\n${SITE.url}\n`);
  return { ok: true, created: !!tempPass, tempPass, mailed, name: m!.name, msg: "" };
}
