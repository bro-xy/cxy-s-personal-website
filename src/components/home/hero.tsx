import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sun } from "lucide-react";
import { hero, site } from "@/content";
import { FlowerIntro } from "./flower-intro";
import { Bloom } from "./bloom";
import styles from "./cover.module.css";

export function Hero() {
  return (
    <section className={styles.cover} aria-labelledby="home-heading">
      <div className={styles.sheet}>
        <div className={styles.copy}>
          <p className={styles.byline}><span lang="en">{site.englishName}</span> / {site.name}</p>
          <h1 id="home-heading" tabIndex={-1}>墙角开了<br /><em>一朵小花。</em></h1>
          <p className={styles.intro}>{hero.subtitle}</p>
          <div className={styles.actions}>
            <Link href="/projects">看我的作品 <ArrowUpRight size={17} aria-hidden /></Link>
            <Link href="/contact#resumes">选择简历 <ArrowUpRight size={15} aria-hidden /></Link>
          </div>
        </div>
        <figure className={styles.scene}>
          <div className={styles.window} role="img" aria-label="浅色墙角的石缝里，长着一朵蓝紫色的小花。"><Bloom /></div>
          <figcaption><span><Sun size={15} aria-hidden /><span className={styles.desktopHint}>移动鼠标，给花一点阳光</span><span className={styles.touchHint}>轻点墙面，给花一点阳光</span></span><FlowerIntro /></figcaption>
        </figure>
        <div className={styles.foot}><span>{site.location} <i>·</i> {site.personality}</span><a href="#current-work">项目与经历 <ArrowDown size={14} aria-hidden /></a></div>
      </div>
    </section>
  );
}
