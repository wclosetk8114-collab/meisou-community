import { SITE, yen } from "./site";

export type Plan = "course" | "bansou";
export type Method = "card" | "split" | "bank";

export const PLAN_NAME: Record<Plan, string> = { course: "瞑想 動画講座I", bansou: `伴走プラン（${SITE.bansouMonths}ヶ月）` };
export const planPrice = (p: Plan) => (p === "course" ? SITE.courseTaxIn : SITE.bansouTaxIn);
export const METHODS: Record<Plan, { key: Method; label: string; note: string }[]> = {
  course: [
    { key: "card", label: "クレジットカード（一括）", note: `${yen(SITE.courseTaxIn)}（税込）` },
    { key: "bank", label: "銀行振込", note: `${yen(SITE.courseTaxIn)}（税込）・振込手数料はご負担ください` },
  ],
  bansou: [
    { key: "card", label: "クレジットカード（一括）", note: `${yen(SITE.bansouTaxIn)}（税込）` },
    { key: "split", label: `クレジットカード（${SITE.bansouInstallCount}回分割）`, note: `毎月 ${yen(SITE.bansouInstallAmount)} × ${SITE.bansouInstallCount}回（総額 ${yen(SITE.bansouInstallAmount * SITE.bansouInstallCount)}）` },
    { key: "bank", label: "銀行振込（一括）", note: `${yen(SITE.bansouTaxIn)}（税込）・振込手数料はご負担ください` },
  ],
};
export const methodLabel = (p: Plan, m: Method) => METHODS[p].find((x) => x.key === m)?.label || "";
export const payLinkOf = (p: Plan, m: Method) =>
  m === "bank" ? "" : p === "course" ? SITE.coursePayLink : m === "split" ? SITE.bansouInstallLink : SITE.bansouPayLink;
export const bankInfo = () => (process.env.BANK_INFO || "").trim();

/** 申し込んだ人へのメール本文 */
export function applyMailText(p: Plan, m: Method, name: string) {
  const link = payLinkOf(p, m);
  const bank = bankInfo();
  const next =
    p === "bansou"
      ? "お支払いが確認できたら、くう公式LINEに「伴走」と送ってください。初回オンラインの日程を決めましょう。"
      : "お支払いが終わると、動画と資料のページが見られるようになります。";
  const pay =
    m === "bank"
      ? `■ お振込先\n${bank || "（担当より、あらためてご連絡します）"}\n\n・金額：${yen(planPrice(p))}（税込）\n・振込手数料はご負担ください\n・お申し込みから7日以内にお振込みください\n・ご入金を確認したら、ログイン方法をメールでお送りします`
      : `■ お支払いはこちら（${methodLabel(p, m)}）\n${link}\n\nお支払いが終わると、そのままアカウント登録の画面に進みます。`;
  return `${name} さん

くう（KUU）の「${PLAN_NAME[p]}」にお申し込みいただき、ありがとうございます。
つっちーです。

${pay}

■ このあとの流れ
${next}

わからないことがあれば、このメールに返信するか、くう公式LINEからご連絡ください。
${SITE.line}

くう（KUU）つっちー
${SITE.url}
`;
}
