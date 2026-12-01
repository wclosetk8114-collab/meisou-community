"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function PageView() {
  const path = usePathname();
  useEffect(() => {
    if (!path || path.startsWith("/admin")) return;
    try {
      fetch("/api/pv", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ p: path, r: document.referrer }) }).catch(() => {});
    } catch {}
  }, [path]);
  return null;
}
