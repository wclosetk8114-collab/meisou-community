import { verifyLine, reply } from "@/lib/line";
import { q, one } from "@/lib/db";
import { myStats } from "@/lib/stats";
import { answerWithAI } from "@/lib/knowledge";
import { linkUrl } from "@/lib/linelink";
import { dragonOf, eggOf, HATCH_MIN } from "@/lib/dragon";
import { SITE } from "@/lib/site";
import { grantPlan } from "@/lib/grant";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DEFAULT_MIN = 10; // 「瞑想した」だけのときの分数

const HELP = `くう公式LINEでできること

・「瞑想した」と送る → 今日の瞑想を記録（「瞑想した 15分」のように分数もOK。書かないときは${DEFAULT_MIN}分で記録）
・記録した分だけ、竜が育ちます
・「竜」と送る → いまの竜のようすを見る
・「記録」と送る → 続いた日数を確認
・「質問 〜」と送る → つっちーAIが答えます
・毎朝7時、瞑想のお知らせと竜のようすが届きます

会員サイト：${SITE.url}/app/meditate`;

/** 公式LINE特典：12/20 対談アーカイブ（友だち追加・「アーカイブ」と送ったときに届く） */
const ARCHIVE_1220 = `▼ 公式LINE特典「村主悠真さん 対談アーカイブ」
なぜあの人は、迷わず願いを叶えていくのか。
─ 村主悠真さんに聞く、約40年の瞑想と「虚次元」

アーカイブはこちら（YouTube）
https://youtu.be/wiUDX90mQKU`;

/** 友だち追加したときのあいさつ */
const WELCOME = `くう公式LINEへようこそ。

毎日、瞑想で静けさにもどる。
そこから、視座がひらく。

「くう（KUU）」は、瞑想と思想の会員制コミュニティです。
タイマーを押すだけの毎日の瞑想、瞑想するほど育つ竜、つっちーへの質問、思想講座などがあります。

▼ 公式LINE特典「瞑想タイプ診断」
4つの質問で、あなたに合う瞑想のやり方がわかります。
${SITE.url}/shindan.html

${ARCHIVE_1220}

▼ くう（KUU）について
${SITE.url}`;

/** まだつながっていない人へ：ログイン（または無料登録）でつなぐリンク */
const LINK_MSG = (uid: string, head: string) =>
  `${head}\n\n下のリンクを開いて、会員サイトのメールアドレスとパスワードでログインすると、LINEとつながります。まだ登録していない方は、同じページから無料登録できます。\n\n${linkUrl(uid)}\n（30分有効）\n\nあとでつなぐこともできます。そのときは「連携」と送ってください。`;

/** 竜のようす（LINE用の文章） */
async function dragonMsg(memberId: string, totalMin: number, beforeMin?: number) {
  const r = await one<{ dragon_name: string | null; dragon_egg: string | null }>(
    "select dragon_name, dragon_egg from meisou.members where id=$1", [memberId]).catch(() => null);
  const d = dragonOf(totalMin);
  const egg = eggOf(r?.dragon_egg);
  const who = r?.dragon_name ? `「${r.dragon_name}」` : totalMin < HATCH_MIN ? egg.name : "あなたの竜";
  const bar = "■".repeat(Math.round(d.progress * 10)) + "□".repeat(10 - Math.round(d.progress * 10));
  const grew = beforeMin !== undefined && dragonOf(beforeMin).index < d.index;
  const head = grew ? `🎉 ${who}が「${d.cur.name}」に育ちました！` : `🐉 ${who}のようす`;
  const next = d.next ? `\n\nつぎの「${d.next.name}」まで あと${d.toNext}分\n${bar}` : "\n\nいちばん大きな姿まで育ちました。";
  const share = grew ? `\n\n育ったことをSNSでシェアする：\n${SITE.url}/app/meditate#share` : "";
  return `${head}\n\nいまの姿：${d.cur.name}\n${d.cur.text}${next}\n\n竜の姿を見る：${SITE.url}/app/meditate${share}`;
}

const z2h = (s: string) => s.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));

export async function POST(req: Request) {
  const body = await req.text();
  if (!verifyLine(body, req.headers.get("x-line-signature"))) return new Response("bad signature", { status: 400 });
  const { events = [] } = JSON.parse(body);
  for (const ev of events) {
    try { await handle(ev); } catch (e: any) { console.error("line event", e?.message); }
  }
  return Response.json({ ok: true });
}

async function handle(ev: any) {
  const uid: string | undefined = ev.source?.userId;
  const rt: string | undefined = ev.replyToken;
  if (!uid || !rt) return;

  if (ev.type === "follow") {
    const m = await one("select id from meisou.members where line_user_id=$1", [uid]);
    if (m) return reply(rt, WELCOME, "おかえりなさい。会員サイトとつながっています。\n\n" + HELP);
    return reply(rt, WELCOME, LINK_MSG(uid, "LINEと会員サイトをつなぐと、ここで瞑想の記録や竜の成長が見られるようになります。"));
  }
  if (ev.type !== "message" || ev.message?.type !== "text") return;
  const raw = String(ev.message.text || "").trim();
  const t = z2h(raw);

  // 6けたのコード → つなぐ（会員サイトから出したコード。前からの方法も使える）
  if (/^\d{6}$/.test(t)) {
    const m = await one<{ id: string; name: string }>(
      "select id, name from meisou.members where line_link_code=$1 and line_code_expires > now()", [t]);
    if (!m) return reply(rt, "コードが見つからないか、期限が切れています。\n「連携」と送ると、ログインしてつなぐリンクが届きます。");
    await q("update meisou.members set line_user_id=null where line_user_id=$1", [uid]);
    await q("update meisou.members set line_user_id=$1, line_link_code=null, line_code_expires=null where id=$2", [uid, m.id]);
    return reply(rt, `${m.name}さん、会員サイトとつながりました。\n\n` + HELP);
  }

  // 伴走プラン：初回オンラインの日程調整
  if (/(伴走|ばんそう)/.test(t)) {
    return reply(rt, `伴走プランのお申し込み、ありがとうございます。

初回オンライン（約60分）の日程を決めましょう。
ご都合のよい日時を、第3希望まで送ってください。

（例）
① 1/6（火）20:00〜
② 1/8（木）10:00〜
③ 1/10（土）14:00〜

つっちーから、確定した日時とオンラインのURLをお送りします。`);
  }

  // 特典：12/20 対談アーカイブ（会員サイトとつながっていなくても受け取れる）
  if (/(アーカイブ|あーかいぶ|対談|特典|12\/20|1220)/.test(t)) {
    return reply(rt, "ご登録ありがとうございます。公式LINE特典のアーカイブをお送りします。\n\n" + ARCHIVE_1220);
  }

  const m = await one<{ id: string; name: string; status: string; is_admin: boolean }>(
    "select id, name, status, is_admin from meisou.members where line_user_id=$1", [uid]);

  // 管理者だけ：銀行振込の入金確認 →「入金 講座 メール 名前」「入金 伴走 メール 名前」
  if (m?.is_admin && /^入金/.test(t)) {
    const mm = t.match(/^入金\s*(講座|動画講座|伴走)\s+(\S+@\S+)(?:\s+(.+))?$/);
    if (!mm) return reply(rt, "入金の確認は、こう送ってください。\n\n入金 講座 メールアドレス 名前\n入金 伴走 メールアドレス 名前\n\n（例）入金 伴走 hanako@example.com 山田花子");
    const r = await grantPlan(mm[2], mm[1] === "伴走" ? "bansou" : "course", mm[3]);
    if (!r.ok) return reply(rt, r.msg);
    return reply(rt, `${r.name}さんの「${mm[1] === "伴走" ? "伴走プラン" : "動画講座"}」を開きました。\n${r.created ? "アカウントを新しく作りました。" : "前からあるアカウントに追加しました。"}\n本人へのメール：${r.mailed ? "送信済み" : "未送信（メール設定がまだ）"}${!r.mailed && r.tempPass ? `\n\n本人に伝えてください\nログイン：${SITE.url}/login\nメール：${mm[2]}\nパスワード：${r.tempPass}` : ""}`);
  }

  // パスワードを忘れた
  if (/^(パスワード|ぱすわーど)/.test(t)) {
    return reply(rt, "パスワードを忘れた方は、このトークに「登録したメールアドレス」を書いて送ってください。つっちーが確認して、ご案内します。");
  }

  // 連携（いつでもつなげる）
  if (/^(連携|れんけい|つなぐ|ログイン)$/.test(t)) {
    if (m) return reply(rt, `${m.name}さんの会員サイトと、すでにつながっています。\n\n別のアカウントにつなぎ直す場合は、こちらから：\n${linkUrl(uid)}\n（30分有効）`);
    return reply(rt, LINK_MSG(uid, "会員サイトとLINEをつなぎます。"));
  }

  if (!m) return reply(rt, LINK_MSG(uid, "まだ会員サイトとつながっていません。"));
  if (m.status !== "active" && m.status !== "free" && !m.is_admin) return reply(rt, `退会済みのため、この機能は使えません。また始めるときはこちらから：${SITE.url}`);

  // 瞑想の記録（記録した分だけ竜が育つ）
  if (/^(瞑想|めいそう)/.test(t) && !/^(瞑想|めいそう)(の)?(質問|しつもん)/.test(t)) {
    const given = Number((t.match(/(\d+)\s*分/) || [])[1] || 0);
    const min = Math.min(180, given > 0 ? given : DEFAULT_MIN);
    const before = await myStats(m.id);
    await q("insert into meisou.meditation_logs (member_id, day, minutes, note) values ($1,(now() at time zone 'Asia/Tokyo')::date,$2,'')", [m.id, min]);
    const s = await myStats(m.id);
    return reply(rt,
      `記録しました（${min}分）。\n今日で${s.streak}日連続です。\n\n明日もまた、静けさにもどりましょう。`,
      await dragonMsg(m.id, s.totalMin, before.totalMin));
  }

  // 竜のようす
  if (/^(竜|りゅう|ドラゴン|たまご|卵)$/.test(t)) {
    const s = await myStats(m.id);
    return reply(rt, await dragonMsg(m.id, s.totalMin));
  }

  if (/^(記録|きろく|日数)$/.test(t)) {
    const s = await myStats(m.id);
    return reply(rt,
      `${m.name}さんの記録\n\n・連続：${s.streak}日\n・合計：${s.totalDays}日（${s.totalMin}分）\n・今日：${s.doneToday ? "できました" : "まだです"}`,
      await dragonMsg(m.id, s.totalMin));
  }

  // 質問 → つっちーAI
  const qm = raw.match(/^(質問|しつもん)[\s　:：、]*([\s\S]*)$/);
  if (qm) {
    const question = qm[2].trim().slice(0, 1000);
    if (!question) return reply(rt, "「質問」のあとに続けて書いてください。\n例：質問 瞑想中に眠くなります");
    const row = await one<{ id: string }>("insert into meisou.questions (member_id, question, is_public) values ($1,$2,false) returning id", [m.id, question]);
    try {
      const a = await answerWithAI(question);
      if (a.text) {
        const clean = a.text.replace(/\*\*/g, "").replace(/^#+\s*/gm, "");
        await q("update meisou.questions set answer=$1, refs=$2, by_ai=true, answered_at=now() where id=$3", [clean, JSON.stringify(a.refs), row!.id]);
        const refs = a.refs.length ? "\n\n参考記事\n" + a.refs.map((r: any) => `・${r.title}\n${r.url.startsWith("http") ? r.url : SITE.url + r.url}`).join("\n") : "";
        return reply(rt, "つっちーAIより\n\n" + clean + refs);
      }
    } catch (e: any) { console.error("line ask", e?.message); }
    return reply(rt, `質問を受け付けました。回答は会員サイトの質問ページに出ます。\n${SITE.url}/app/qa`);
  }

  return reply(rt, HELP);
}
