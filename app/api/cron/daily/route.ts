import { q } from "@/lib/db";
import { push, pushToMembers, lineReady } from "@/lib/line";
import { myStats } from "@/lib/stats";
import { dragonOf } from "@/lib/dragon";
import { SITE } from "@/lib/site";
import { finishInstallments } from "@/lib/stripe";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** 毎朝7時（日本時間）に Vercel Cron から呼ばれる */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = req.headers.get("authorization");
  const ua = req.headers.get("user-agent") || "";
  if (secret ? auth !== `Bearer ${secret}` : !ua.includes("vercel-cron")) return new Response("forbidden", { status: 403 });
  // 0) 伴走プランの分割（6回）を払い終えた人は、自動で止める
  const finished = await finishInstallments(SITE.bansouInstallAmount, SITE.bansouInstallCount);
  if (!lineReady()) return Response.json({ skipped: "LINE not configured", finished });

  // 1) 朝のあいさつ：「今日の瞑想はしましたか？」（有料会員・無料登録の両方）
  const rows = await q<{ id: string; line_user_id: string; name: string; dragon_name: string | null }>(
    `select id, line_user_id, name, dragon_name from meisou.members
     where line_user_id is not null and line_remind and status in ('active','free')`);
  let sent = 0;
  for (const r of rows) {
    try {
      const s = await myStats(r.id);
      const d = dragonOf(s.totalMin);
      const who = r.dragon_name ? `「${r.dragon_name}」` : "竜";
      const streakLine = s.doneToday
        ? `今日の瞑想、もうできていますね。いま${s.streak}日連続です。`
        : s.streak > 0
          ? `いま${s.streak}日連続。今日もつなげましょう。`
          : s.totalDays > 0 ? "昨日はお休みでした。今日からまた、はじめましょう。" : "今日が、はじめの1日です。";
      const dragonLine = d.next
        ? `${who}（いまの姿：${d.cur.name}）は、あと${d.toNext}分で「${d.next.name}」に育ちます。`
        : `${who}は「${d.cur.name}」。いちばん大きな姿です。`;
      const msg = s.doneToday
        ? `おはようございます、${r.name}さん🌅\n\n${streakLine}\n${dragonLine}\n\nすてきな一日を。`
        : `おはようございます、${r.name}さん🌅\n今日の瞑想は、もうしましたか？\n\n${streakLine}\n${dragonLine}\n\n3分だけでも、静けさにもどりましょう。\n▶ タイマー：${SITE.url}/app/meditate\n\n終わったら「瞑想した」と送るだけで記録できます。`;
      await push(r.line_user_id, msg);
      sent++;
    } catch (e: any) { console.error("morning", e?.message); }
  }

  // 2) 明日の思想講座をお知らせ（有料会員だけ）
  const lives = await q<{ id: string; title: string; t: string }>(
    `select id, title, to_char(starts_at at time zone 'Asia/Tokyo','MM月DD日 HH24:MI') t from meisou.live_sessions
     where notified_at is null and (starts_at at time zone 'Asia/Tokyo')::date = (now() at time zone 'Asia/Tokyo')::date + 1`);
  for (const l of lives) {
    await pushToMembers(`【明日】月1回 思想講座\n「${l.title}」\n${l.t}〜 オンライン\n\n参加URLはこちら\n${SITE.url}/app/live`, undefined, true);
    await q("update meisou.live_sessions set notified_at=now() where id=$1", [l.id]);
  }
  return Response.json({ sent, lives: lives.length, finished });
}
