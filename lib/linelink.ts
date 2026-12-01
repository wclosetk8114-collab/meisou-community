import crypto from "crypto";
import { SITE } from "./site";

const secret = () => process.env.SESSION_SECRET || "dev-secret-change-me";
const sign = (s: string) => crypto.createHmac("sha256", secret()).update("line-link:" + s).digest("base64url");

/** LINEのユーザーIDから、30分だけ使える連携用トークンを作る */
export function makeLinkToken(lineUserId: string) {
  const exp = Math.floor(Date.now() / 1000) + 30 * 60;
  const body = Buffer.from(`${lineUserId}.${exp}`).toString("base64url");
  return `${body}.${sign(body)}`;
}

/** トークンが正しく期限内なら LINEのユーザーID を返す */
export function readLinkToken(token: string): string | null {
  const [body, sig] = String(token || "").split(".");
  if (!body || !sig) return null;
  const good = sign(body);
  try { if (!crypto.timingSafeEqual(Buffer.from(good), Buffer.from(sig))) return null; } catch { return null; }
  const [uid, exp] = Buffer.from(body, "base64url").toString().split(".");
  if (!uid || !/^U[0-9a-f]{32}$/.test(uid) || Number(exp) < Date.now() / 1000) return null;
  return uid;
}

export const linkUrl = (lineUserId: string) => `${SITE.url}/line-link?t=${makeLinkToken(lineUserId)}`;
