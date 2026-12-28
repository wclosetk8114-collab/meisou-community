// 瞑想 動画講座の中身（LP・講座ページ・取り込みで共通）
const DOC = (id: string) => `https://docs.google.com/document/d/${id}/view`;
const SLIDE = (id: string) => `https://docs.google.com/presentation/d/${id}/view`;
const FILE = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export type Lesson = { no: number; title: string; time: string; desc: string; video: string; materials: { label: string; url: string }[] };

export const LESSONS: Lesson[] = [
  { no: 1, title: "瞑想とはなにか──意識の重力から自由になる", time: "56分", video: "https://youtu.be/oJHGRCdjz_0",
    desc: "わたしたちは、思考・感情・まわりの情報にいつも引っぱられて生きています。この「意識の重力」から、瞑想で自由になるしくみを学びます。目に見える世界（実次元）と、その奥にひろがる世界（虚次元）という見方と、瞑想の4つの段階の全体図。",
    materials: [{ label: "第1回 資料", url: DOC("1v-gZ-XhIyFCilv0CL1ygaBsIrp8gmId1r1ansrlr4HI") }] },
  { no: 2, title: "毎日の瞑想で「とっ払う」──瞑想の基礎体力", time: "1時間16分", video: "https://youtu.be/AMRPwyYBi6c",
    desc: "頭の中は、ずっと臨戦態勢。雑念は消さなくていい、気づくだけでいい理由と、毎日続けるための基礎体力づくり。「成長」と「進化」のちがい。本来の自分は、足すより「削る」ことで近づいていく話。",
    materials: [{ label: "第2回 資料", url: DOC("1U0cYdumuERONZh_GO_3TLL39sHjxNewoJsOtjl_vwEg") }] },
  { no: 3, title: "自分と向き合う瞑想──いいところと、落とし穴", time: "1時間17分", video: "https://youtu.be/7R3Apb2BdcM",
    desc: "言葉にできない感情や記憶が出てきて、手放せていくしくみ。向き合いすぎて「自分はこういう人」と固めてしまう、イメージの世界に入りこみすぎる…といった注意点。行動を書きかえる「行動進化論」と、時間の感じ方の変え方。",
    materials: [{ label: "第3回 資料", url: DOC("16XyxTKepUki9qh9QuXUJYZp196SmkAdD3j12spNByz4") }] },
  { no: 4, title: "ひらいてくる力を受けとめる「器」をつくる", time: "1時間18分", video: "https://youtu.be/tkawLU4RCvg",
    desc: "瞑想を続けるとひらいてくる力を、ちゃんと活かすための3つの土台──基礎の力・精神性・純粋性。「覚醒」と「統合」とはなにか。日々コツコツ整えていくポイント。",
    materials: [{ label: "第4回 資料", url: DOC("17BKhs4ATiwl8XOrjewSzjNwNuGotLYmxn0X361syr4I") }] },
  { no: 5, title: "自我がほどけて、本来の自分がひらく", time: "1時間32分", video: "https://youtu.be/3FzV_liQ04s",
    desc: "役割や評価でかためてきた自分がゆらぐとき、なにが起きているのか。自我・真我・無我と、進化のプロセスを段階で理解します。自分でつけている「能力の天井」のはずし方、視座のひろげ方、俯瞰日記のワーク。",
    materials: [
      { label: "第5回 資料", url: DOC("16ytN5H-cZvFTOkaR3rikQqPmrDAzEi393Bo18VYzhQs") },
      { label: "スライド「自我と真我と無我」", url: FILE("1Hits4xOgGPwiK8wQiMcyek8P69axYel3") },
    ] },
  { no: 6, title: "力が出やすくなる条件と「次元の地図」", time: "1時間1分", video: "https://youtu.be/BKW85gVJepY",
    desc: "雑念が静まるほど、直感が入ってくる。自分と他人の境目がゆるむと、まわりの協力も得られやすくなる。4次元〜8次元の「次元の地図」で、マインドフルネス・微分瞑想・臨場感瞑想・虚次元瞑想の位置づけを整理します。",
    materials: [] },
  { no: 7, title: "微分瞑想──感情を分解して、手放す", time: "1時間8分", video: "https://youtu.be/VrvJiGQi2K0",
    desc: "怒りや不安が、どこで生まれて、どうピークをむかえ、どう消えていくか。感情を時間で区切って見ていく「微分瞑想」。ひとつの感情を奥まで掘りさげる方法と、無意識にかかっている「3つの圧」、自分探しのループの罠。",
    materials: [
      { label: "微分瞑想 講義資料", url: DOC("1gZsGGI-L-X2UfJlne78H_PFMhQJ397ZDoopunU17YAM") },
      { label: "微分瞑想 スライド", url: SLIDE("1YuCDWri6sL35g-o90977zplVesev291NrvdqGFOFYj0") },
    ] },
  { no: 8, title: "臨場感瞑想──なりたい自分を、無意識にすりこむ", time: "57分", video: "https://youtu.be/Fb0jHtdJfPI",
    desc: "なりたい自分の「世界観」をつくり、いまの自分と重ねていく臨場感瞑想。大きな目標を無意識に入れて、がんばらなくても自然と動ける状態へ。臨場感を高める要素と、つまずいたときの戻り方。",
    materials: [
      { label: "臨場感瞑想 資料", url: DOC("12IlZK6SO_7wrW_0oqoXZhbZo1MSFFwQj2WFfjEBeYTc") },
      { label: "第8回 スライド", url: SLIDE("1A9GQlDsdX3_hHDJPg1B_GsPtg7PmhK9KSAfiLrOHaNI") },
    ] },
  { no: 9, title: "虚次元瞑想", time: "", video: "", desc: "準備中です。公開したら、受講中の方はそのまま見られます。", materials: [] },
  { no: 10, title: "（準備中）", time: "", video: "", desc: "準備中です。公開したら、受講中の方はそのまま見られます。", materials: [] },
];
export const RELEASED = LESSONS.filter((l) => l.video).length;
