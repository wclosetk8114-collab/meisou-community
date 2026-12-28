import crypto from "crypto";

const KEY = () => process.env.STRIPE_SECRET_KEY || "";
export const stripeReady = () => !!KEY();

async function call(method: string, path: string, params?: Record<string, string>) {
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY()}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: params ? new URLSearchParams(params).toString() : undefined,
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error?.message || `Stripe ${res.status}`);
  return json;
}

export type PaidSession = { id: string; email: string; name: string; customer: string; subscription: string; amount: number; mode: string; claimed: string };

/** 決済が完了したチェックアウトか確認して、メール等を返す */
export async function getPaidSession(id: string): Promise<PaidSession | null> {
  if (!stripeReady() || !/^cs_[\w]+$/.test(id)) return null;
  try {
    const s = await call("GET", `/checkout/sessions/${id}`);
    const ok = s.status === "complete" && (s.payment_status === "paid" || s.payment_status === "no_payment_required");
    if (!ok) return null;
    return {
      id: s.id,
      email: String(s.customer_details?.email || s.customer_email || "").toLowerCase(),
      name: String(s.customer_details?.name || ""),
      customer: typeof s.customer === "string" ? s.customer : s.customer?.id || "",
      subscription: typeof s.subscription === "string" ? s.subscription : s.subscription?.id || "",
      amount: Number(s.amount_total || 0),
      mode: String(s.mode || ""),
      claimed: String(s.metadata?.kuu_claimed || ""),
    };
  } catch (e: any) {
    console.error("getPaidSession", e?.message);
    return null;
  }
}

/** 動画講座の決済を「受講登録済み」にする（同じ決済で2回登録できないように） */
export async function markClaimed(id: string, memberId: string) {
  if (!stripeReady()) return;
  try { await call("POST", `/checkout/sessions/${id}`, { "metadata[kuu_claimed]": memberId }); } catch (e: any) { console.error("markClaimed", e?.message); }
}

export async function cancelSubscription(subId: string) {
  if (!stripeReady() || !subId) return;
  try { await call("DELETE", `/subscriptions/${subId}`); } catch (e: any) { console.error("cancelSubscription", e?.message); }
}

/** Webhook の署名チェック */
export function verifyWebhook(body: string, header: string | null): any | null {
  const secret = process.env.STRIPE_WEBHOOK_SECRET || "";
  if (!secret || !header) return null;
  const parts = Object.fromEntries(header.split(",").map((kv) => kv.split("=") as [string, string]));
  const t = parts["t"], v1 = parts["v1"];
  if (!t || !v1) return null;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
  try {
    if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(v1))) return null;
  } catch { return null; }
  if (Math.abs(Date.now() / 1000 - Number(t)) > 600) return null;
  return JSON.parse(body);
}

/** 伴走プランの分割払い：決まった回数を払い終えたサブスクを、次の請求の前に止める */
export async function finishInstallments(amount: number, count: number) {
  if (!stripeReady()) return 0;
  let done = 0;
  try {
    const subs = await call("GET", "/subscriptions?status=active&limit=100");
    for (const sub of subs.data || []) {
      const item = sub.items?.data?.[0];
      if (!item || item.price?.unit_amount !== amount || item.price?.currency !== "jpy" || sub.cancel_at_period_end) continue;
      const inv = await call("GET", `/invoices?subscription=${sub.id}&status=paid&limit=20`);
      if ((inv.data || []).length >= count) {
        await call("POST", `/subscriptions/${sub.id}`, { cancel_at_period_end: "true" });
        done++;
      }
    }
  } catch (e: any) { console.error("finishInstallments", e?.message); }
  return done;
}
