// app/components/Generator.tsx
"use client";

import { useEffect, useState } from "react";

export default function Generator() {
  const [bg, setBg] = useState<string>("");

  useEffect(() => {
    // one-shot procedural background (two blobs + base)
    setBg([
      "radial-gradient(circle at 50% 40%, #ff7a7a 0%, rgba(255,122,122,0) 40%)",
      "radial-gradient(circle at 70% 70%, #ffd27a 0%, rgba(255,210,122,0) 35%)",
      "linear-gradient(180deg, #0f1220 0%, #0a0d1a 50%, #0f1220 100%)",
    ].join(", "));
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundImage: bg,
        backgroundColor: "#0f1220", // fallback
        pointerEvents: "none",      // stays behind content
        zIndex: -1,
      }}
    />
  );
}