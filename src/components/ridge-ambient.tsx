import { createElement } from "react";
import Script from "next/script";
import "../../public/trail/ambient.css";

export function RidgeAmbient() {
  return <>{createElement("ridge-ambient", { "data-base": "/trail/" },
    <div className="ridge-backdrop" aria-hidden="true">
      <picture>
        <source media="(max-aspect-ratio:1/1)" srcSet="/trail/ridge-phone.webp?v=ridge-still-1" />
        {/* This decorative poster remains visible when motion is reduced. */}
        <img src="/trail/ridge.webp?v=ridge-still-1" alt="" />
      </picture>
      <video muted playsInline loop preload="none" />
    </div>,
    <button className="ridge-toggle" type="button" hidden aria-label="播放山景背景" title="播放山景背景">▶</button>
  )}<Script src="/trail/ambient.js" strategy="afterInteractive" /></>;
}
