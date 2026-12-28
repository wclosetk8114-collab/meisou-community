import nodemailer from "nodemailer";

// Gmail から自動でメールを送る（Vercel の環境変数 MAIL_USER / MAIL_PASS〔Gmailのアプリパスワード〕）
export const mailReady = () => !!(process.env.MAIL_USER && process.env.MAIL_PASS);

export async function sendMail(to: string, subject: string, text: string) {
  if (!mailReady()) return false;
  const user = process.env.MAIL_USER!;
  const t = nodemailer.createTransport({ service: "gmail", auth: { user, pass: process.env.MAIL_PASS! } });
  try {
    await t.sendMail({ from: `"くう（KUU）つっちー" <${user}>`, to, subject, text, replyTo: user });
    return true;
  } catch (e: any) {
    console.error("sendMail", e?.message);
    return false;
  }
}
