// 名前や価格はここを変えると全ページに反映されます
export const SITE = {
  name: "くう（KUU）",
  en: "KUU — MEDITATION COMMUNITY",
  tagline: "毎日、瞑想で静けさにもどる。そこから、視座がひらく。",
  monthly: 3980, // 税込・月額（期間限定価格）
  // この日時まで、会員機能を無料登録だけで使える（キャンペーン）
  freeUntil: "2027-01-01T00:00:00+09:00",
  course: 50000, // 税別
  courseTaxIn: 55000,
  lessonsCount: 10,
  // Stripe の動画講座 決済リンク（55,000円・1回払い）。空のあいだは公式LINEで申し込み
  coursePayLink: "https://buy.stripe.com/7sYaEX1P1f0J3Bc67q6g80X",
  // 伴走プラン（2ヶ月・月2回オンライン・会員機能と動画講座込み）
  bansou: 100000, // 税別
  bansouTaxIn: 110000,
  bansouMonths: 2,
  bansouPerMonth: 2,
  // Stripe の伴走プラン 決済リンク（110,000円・1回払い）
  bansouPayLink: "https://buy.stripe.com/28E6oH3X99Gpb3E8fy6g80Y",
  // 伴走プランの分割払い（毎月18,334円×6回）
  bansouInstallLink: "https://buy.stripe.com/28E9AT65h2dX0p03Zi6g80Z",
  bansouInstallAmount: 18334,
  bansouInstallCount: 6,
  // 会員向けLINEオープンチャット（会員ページだけに表示）
  openchat: "https://line.me/ti/g2/O0jG0dVL1dBCTZVCQ7psSwD3I8WQjSlBpR-Qtg?utm_source=invitation&utm_medium=link_copy&utm_campaign=default",
  // 無料のLINEオープンチャット（イベント・最新情報。だれでも入れる）
  freeOpenchat: "https://line.me/ti/g2/JDZAsLhGeNsPmgRowt8w8ds2JzsKt7byFy3QZw?utm_source=invitation&utm_medium=link_copy&utm_campaign=default",
  // Stripe の月額3,980円 決済リンク（初月30日無料。入れると「会員になる」ボタンが決済に飛ぶ。空なら参加コード登録）
  payLink: "https://buy.stripe.com/6oU3cv79l7yh0p0eDW6g80V",
  // くう公式LINE（運営への連絡窓口）
  line: "https://lin.ee/NlWRY0V",
  // つっちー（土屋）の各種SNS（案内人のところに表示）
  sns: [
    { name: "公式HP", url: "https://tsucchi-site.vercel.app" },
    { name: "note", url: "https://note.com/kai8114" },
    { name: "Instagram", url: "https://www.instagram.com/chiho.8114?stkn=MW8xc290aTA1ZGpieA%3D%3D&utm_source=qr" },
    { name: "Threads", url: "https://www.threads.net/@chiho.8114" },
    { name: "X", url: "https://x.com/Chiho8114" },
    { name: "YouTube", url: "https://www.youtube.com/@%E3%81%A4%E3%81%A3%E3%81%A1%E3%83%BCMETAPEACE" },
    { name: "TikTok", url: "https://www.tiktok.com/@chiho.8114" },
    { name: "Substack", url: "https://chiho8114.substack.com" },
  ],
  // 公開日（この日時まではトップが「Coming soon」になる。?preview=kuu で中を確認できる）
  releaseAt: "2026-12-01T09:00:00+09:00",
  url: "https://meisou-community.vercel.app",
};
export const joinHref = () => SITE.payLink || "/signup";
export const yen = (n: number) => n.toLocaleString("ja-JP") + "円";

/** 無料キャンペーン中か（12/31まで、会員機能を無料登録で開放） */
export const freeCampaign = () => Date.now() < Date.parse(SITE.freeUntil);
