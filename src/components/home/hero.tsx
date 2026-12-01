import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { hero, site } from "@/content";
import { FlowerIntro } from "./flower-intro";
import { Bloom } from "./bloom";
import styles from "./cover.module.css";

export function Hero() {
  return (
    <section className={styles.cover} aria-labelledby="home-heading">
      <div className={styles.sheet}>
        <div className={styles.mast}><span>PERSONAL PORTFOLIO</span><span>SHANGHAI · 上海</span></div>
        <div className={styles.spread}>
          <div className={styles.copy}>
            <h1 id="home-heading" tabIndex={-1}>
              <span className={styles.signature} lang="en">{site.englishName}<i aria-hidden>✳</i></span>
              <span className={styles.name}>{hero.greeting}{site.name}。</span>
            </h1>
            <p>{hero.subtitle}</p>
            <div className={styles.actions}>
              <Link href="/projects">看作品集 <ArrowUpRight size={17} /></Link>
              <Link href="/contact#resumes">选择简历 <ArrowUpRight size={15} /></Link>
            </div>
          </div>
          <figure className={styles.plate}>
            <div className={styles.mat}><Bloom /></div>
            <figcaption><span>墙角开了一朵小花</span><FlowerIntro /></figcaption>
          </figure>
        </div>
        <div className={styles.colophon}><span><i /> 软件工程在读 <b>/</b> {site.personality}</span><a href="#current-work">项目与经历 <ArrowDownRight size={15} /></a></div>
      </div>
    </section>
  );
}
