// メディアのジャンル（記事のタイトルから自動で分ける。上から順に当てはめる）
export const GENRES = [
  { key: "radio", label: "ラジオ" },
  { key: "start", label: "はじめての瞑想" },
  { key: "howto", label: "いろいろな瞑想" },
  { key: "habit", label: "続けるコツ" },
  { key: "mind", label: "心と感情" },
  { key: "body", label: "体と姿勢" },
  { key: "life", label: "暮らしと瞑想" },
  { key: "other", label: "そのほか" },
] as const;
export type GenreKey = (typeof GENRES)[number]["key"];

const RULES: [GenreKey, RegExp][] = [
  ["body", /座り方|姿勢|肩|首|体調|ボディ|からだ|体を/],
  ["howto", /呼吸を数える|歩きながら|書く瞑想|音を聴く|感謝の瞑想|やさしさの瞑想|寝る前|1分リセット|ふりかえる瞑想|瞑想のやり方/],
  ["start", /はじめて|ようこそ|目は閉じる|アプリや音楽|1分しかない|眠くなる|考えごと|入門/],
  ["mind", /イライラ|不安|比べ|人間関係|頭がいっぱい|うまくできた|手放す|いい考え|感情|落ちこむ/],
  ["habit", /続|三日坊主|同じ時間|サボ|記録|一緒に瞑想|やる気|習慣|毎日やる|やらなきゃ|100日|効果がわからない|小さな変化|旅行/],
  ["life", /忙しい|家族|スマホ|仕事|朝の瞑想|夜の瞑想|暮らし/],
];

export function genreOf(p: { kind: string; title: string }): GenreKey {
  if (p.kind === "radio") return "radio";
  for (const [k, re] of RULES) if (re.test(p.title)) return k;
  return "other";
}
export const genreLabel = (k: string) => GENRES.find((g) => g.key === k)?.label || "";
// redeploy 1798451133
