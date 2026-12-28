import Image from "next/image";
import { createElement } from "react";
import { indieProject } from "@/content";
import { Section } from "@/components/ui/section";

export function FeaturedProject() {
  const p = indieProject;
  const shots = p.screenshots ?? [];

  return (
    <Section id="project-development" eyebrow="项目开发" title="从想法到上线">
      <div className="poem-feature">
        <div className="poem-detail">
          <h3>{p.name}</h3>
          <p className="poem-byline">{p.role} · {p.period}</p>
          <p>{p.overview}</p>
          <ul>{p.points.map(point => <li key={point}>{point}</li>)}</ul>
          <p className="poem-stack">{p.tags.join(" / ")}</p>
          <figure>
            <Image src={p.qrcode ?? "/images/miniapp/qrcode.jpg"} alt={p.name + "二维码"} width={132} height={132} />
            <figcaption><strong>已正式上线</strong>微信扫一扫，立即体验</figcaption>
          </figure>
        </div>
        {shots.length > 0 && createElement("app-reader", {role:"region", "aria-label":"小程序界面", "aria-roledescription":"轮播"},
          <div className="reader-window" tabIndex={0} aria-label="左右滑动查看界面">
            {shots.map(({src, label}) => (
              <Image key={src} src={src} alt={label} width={1206} height={2622} draggable={false} sizes="265px" />
            ))}
          </div>,
          <div className="reader-nav" hidden>
            <button type="button" aria-label="上一个界面">←</button>
            <output aria-live="polite"/>
            <button type="button" aria-label="下一个界面">→</button>
          </div>
        )}
      </div>
    </Section>
  );
}
