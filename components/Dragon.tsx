import { eggOf, type DragonKey } from "@/lib/dragon";

// アニメーションする竜（AI動画から作ったアニメーションWebP。卵の種類で色がかわる）
export default function Dragon({ stage, size = 180, egg }: { stage: DragonKey; size?: number; egg?: string | null }) {
  const E = eggOf(egg);
  return (
    <div className={`dragon dragon-${stage}`} style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/dragon/anim/${stage}.webp`} alt="育つ竜" width={size} height={size}
        style={{ filter: E.filter === "none" ? undefined : E.filter }} />
    </div>
  );
}
