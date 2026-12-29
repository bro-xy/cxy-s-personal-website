import Image from "next/image";
import { createElement } from "react";
import { indieProject } from "@/content";

export function FeaturedProject() {
  const p = indieProject;
  const shots = p.screenshots ?? [];
  return (
    <section id="project-development" className="work-chapter app-story" aria-labelledby="app-title">
      <div className="app-heading">
        <p className="work-label">独立开发　/　微信小程序</p>
        <h2 id="app-title">古诗词练习</h2>
        <p className="prize">2026.02 — 2026.04　·　已上线</p>
      </div>
      {shots.length > 0 && createElement("poetry-reader", { role:"region", "aria-label":"小程序界面", "aria-roledescription":"轮播" },
        <div className="poetry-stage" tabIndex={0} aria-label="左右滑动，轻点中间的界面查看大图">
          {shots.map(({src, label}, i) => (
            <a href={src} key={src} data-view={label} data-offset={i === shots.length-1 ? -1 : i} aria-label={`查看${label}`}>
              <Image src={src} alt={label} width={1206} height={2622} draggable={false} sizes="(max-width:760px) 55vw, 250px" />
            </a>
          ))}
        </div>,
        <div className="poetry-nav" hidden>
          <button type="button" aria-label="上一个界面">←</button>
          <output aria-live="polite" />
          <button type="button" aria-label="下一个界面">→</button>
        </div>
      )}
      <div className="app-copy">
        <h3>读不懂的诗，直接问诗人。</h3>
        <p>{p.overview}</p>
        <p>{p.points[0]}</p>
        <p className="credit">{p.tags.slice(0,3).join("　/　")}</p>
        <figure className="scan-code">
          <a data-view="古诗词练习 · 微信小程序码" href={p.qrcode}>
            <Image src={p.qrcode ?? "/images/miniapp/qrcode.jpg"} alt="古诗词练习小程序码" width={125} height={125} unoptimized />
          </a>
          <figcaption><strong>打开小程序</strong>微信扫码或长按识别</figcaption>
        </figure>
      </div>
    </section>
  );
}
