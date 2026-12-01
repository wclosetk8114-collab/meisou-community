import { one } from "./db";
import { myStats } from "./stats";
import { dragonOf, eggOf, HATCH_MIN } from "./dragon";
import { SITE } from "./site";

export const isId = (s: string) => /^[0-9a-f-]{36}$/.test(s);

/** シェアに使う数字と文章 */
export async function shareData(memberId: string) {
  const m = await one<{ name: string; dragon_name: string | null; dragon_egg: string | null }>(
    "select name, dragon_name, dragon_egg from meisou.members where id=$1", [memberId]);
  if (!m) return null;
  const s = await myStats(memberId);
  const d = dragonOf(s.totalMin);
  const who = m.dragon_name || (s.totalMin < HATCH_MIN ? eggOf(m.dragon_egg).name : "わたしの竜");
  const url = `${SITE.url}/share/${memberId}`;
  const lines = [
    s.streak > 0 ? `瞑想${s.streak}日連続できた🌙` : `今日も瞑想できた🌙`,
    `合計${s.totalDays}日・${s.totalMin}分`,
    `${who}は「${d.cur.name}」に育ちました🐉`,
    "",
    "毎日、瞑想で静けさにもどる。",
    "#くう瞑想 #瞑想習慣 #KUU",
  ];
  return { name: m.name, who, stage: d.cur.name, stageText: d.cur.text, streak: s.streak, totalDays: s.totalDays, totalMin: s.totalMin, egg: m.dragon_egg, text: lines.join("\n"), url };
}
