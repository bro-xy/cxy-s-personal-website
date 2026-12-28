import { lifePhotos } from "@/content";
import Image from "next/image";
import { createElement, type ReactNode } from "react";
import Script from "next/script";
import "../../public/journal/scenes.css";
import "./chapters.css";
import { RidgeAmbient } from "./ridge-ambient";
import Link from "next/link";
import "../../public/trail/chapter-route.css";

const trailheads = {
  about: ["01", "林口晨光"],
  projects: ["02", "雪岭湖畔"],
  activities: ["03", "林间木桥"],
  contact: ["04", "山顶暮色"],
};

export function PageHeader({ scene, eyebrow, title, description, links, children }: {
  scene: "about" | "projects" | "activities" | "contact";
  eyebrow: string;
  title: ReactNode;
  description: string;
  links: [string, string][];
  children: ReactNode;
}) {
  const visual = createElement("journal-scene", {
    kind: scene,
    "data-album": scene === "about" ? JSON.stringify(lifePhotos) : undefined,
  }, children);
  return (
    <><RidgeAmbient /><header className="field-header route-chapter" data-stop={scene}>
      <div className="field-spread">
        <div className="field-copy">
          <p className="field-kicker"><span className="chapter-mile">{trailheads[scene][0]}</span> / {trailheads[scene][1]} · {eyebrow}</p>
          <h1>{scene === "about" ? title : <span className="brush-text">{title}</span>}</h1>
          <p className="field-lead">{description}</p>
          {scene === "contact" && visual}
          <nav className="field-index" aria-label="页内导航">
            {links.map(([label, id]) => <a key={id} href={"#" + id}>{label} <span aria-hidden>↘</span></a>)}
          </nav>
          <Link className="chapter-return" href={"/#stop-" + scene}>← 回到这段山路</Link>
        </div>
        {scene !== "contact" && visual}
      </div>
      <Script src="/journal/scenes.js" strategy="afterInteractive" />
    </header></>
  );
}

export function ChapterPhoto({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="field-figure">
      <div className="field-photo"><Image src={src} alt={alt} fill sizes="(max-width: 720px) 92vw, 48vw" priority /></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function ProjectCover() {
  return (
    <figure className="field-figure">
      <div className="field-screens">
        <Image src="/images/miniapp/01-home.png" alt="古诗词练习小程序首页" width={200} height={400} priority />
        <Image src="/images/miniapp/06-poet.png" alt="诗人对话界面" width={200} height={400} />
      </div>
      <figcaption>古诗词练习小程序 · 首页与诗人对话</figcaption>
    </figure>
  );
}

export function ChapterPass({ next }: { next: keyof typeof trailheads | "home" }) {
  const names = { projects: "项目与作品", activities: "兼职与副业", contact: "联系我", home: "向野而生", about: "关于我" };
  const mile = next === "home" ? "首页" : trailheads[next].join(" / ");
  return (
    <Link className="chapter-pass" data-next={next} href={next === "home" ? "/" : "/" + next}>
      <span><small>{mile}</small><strong>{names[next]}</strong></span>
      <i aria-hidden="true">→</i>
    </Link>
  );
}
