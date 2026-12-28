import { createElement } from "react";
import Image from "next/image";
import { lifePhotos } from "@/content";

export function LifeGallery() {
  return (
    <section id="life" className="trail-life" aria-labelledby="life-title">
      <div className="life-heading">
        <span aria-hidden="true">02</span>
        <h2 id="life-title">生活碎片</h2>
        <p>徒步、旅行，还有一些日常</p>
        <a className="life-next" href="#work-atlas">作品地图 <span aria-hidden="true">↓</span></a>
      </div>
      {createElement("trail-album", { role: "region", "aria-label": "生活照片", "aria-roledescription": "轮播" },
        <div className="life-prints">
          {lifePhotos.map(({ src, alt }) => (
            <figure key={src}>
              <Image src={src} alt={alt} width={720} height={960} sizes="(max-aspect-ratio:1/1) 58vw, 25vw" />
              <figcaption>{alt}</figcaption>
            </figure>
          ))}
        </div>,
        <div className="life-pager" hidden>
          <button type="button" data-prev="" aria-label="上一张照片">←</button>
          <span className="life-count" />
          <span className="life-time" aria-hidden="true" />
          <button type="button" data-forward="" aria-label="下一张照片">→</button>
          <button type="button" data-play="" aria-label="暂停轮播" />
        </div>
      )}
    </section>
  );
}
