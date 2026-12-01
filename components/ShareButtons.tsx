"use client";
import { useState } from "react";

type Props = { text: string; url: string; imageUrl: string; squareUrl: string };

export default function ShareButtons({ text, url, imageUrl, squareUrl }: Props) {
  const [msg, setMsg] = useState("");
  const full = `${text}\n${url}`;
  const enc = encodeURIComponent;
  const links = [
    { name: "X", href: `https://x.com/intent/post?text=${enc(text)}&url=${enc(url)}`, bg: "#000" },
    { name: "Threads", href: `https://www.threads.net/intent/post?text=${enc(full)}`, bg: "#222" },
    { name: "LINE", href: `https://social-plugins.line.me/lineit/share?url=${enc(url)}&text=${enc(text)}`, bg: "#06c755" },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, bg: "#1877f2" },
  ];

  async function copy() {
    try { await navigator.clipboard.writeText(full); setMsg("文章をコピーしました"); } catch { setMsg("コピーできませんでした"); }
  }

  /** スマホの共有（インスタ・ストーリーズなどに画像ごと送れる） */
  async function shareImage() {
    try {
      const blob = await (await fetch(squareUrl)).blob();
      const file = new File([blob], "kuu-meditation.png", { type: "image/png" });
      const nav: any = navigator;
      if (nav.canShare && nav.canShare({ files: [file] })) {
        await nav.share({ files: [file], text: full });
        return;
      }
      if (nav.share) { await nav.share({ text, url }); return; }
      window.open(squareUrl, "_blank");
    } catch { /* キャンセルなど */ }
  }

  return (
    <div className="card" style={{ marginTop: 16 }} id="share">
      <p className="label" style={{ marginBottom: 4 }}>SHARE</p>
      <h3 style={{ marginTop: 0 }}>瞑想の記録をシェアする</h3>
      <img src={imageUrl} alt="シェア画像" style={{ width: "100%", borderRadius: 12, border: "1px solid var(--line)" }} />
      <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 13.5, margin: "12px 0", padding: 12, borderRadius: 10, background: "rgba(255,255,255,.05)" }}>{text}</pre>
      <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
        {links.map((l) => (
          <a key={l.name} href={l.href} target="_blank" rel="noreferrer" className="btn small noarrow" style={{ background: l.bg, borderColor: l.bg, color: "#fff" }}>{l.name}</a>
        ))}
        <button type="button" onClick={shareImage} className="btn small gold">インスタ・画像で送る</button>
        <button type="button" onClick={copy} className="btn small ghost">文章をコピー</button>
      </div>
      <p className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>
        インスタは「インスタ・画像で送る」から、ストーリーズや投稿に画像を送れます（スマホ）。パソコンでは画像が開くので保存してください。
        {msg && <><br /><b>{msg}</b></>}
      </p>
    </div>
  );
}
