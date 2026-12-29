import { createElement } from "react";
import Link from "next/link";
import { TrailEngine } from "./trail-engine";
import { trailStops as stops } from "@/content/trail";
import "../../../public/trail/journey.css";

const works = [
  { id: "video-works", sign: "微课与影像", title: "微课与动画", note: "《茅屋为秋风所破歌》把公众号、视频和小程序串成一堂课。它和动画《赵州匠魂》都获得了全国三等奖。" },
  { id: "project-testing", sign: "测试项目", href: "/testing", title: "IMS 销量报表系统", note: "报表上的销量是怎么算出来的？我从原始数据算起，用 Excel 逐项核对了 50+ 项核心指标。" },
  { id: "project-development", sign: "小程序开发", title: "古诗词练习小程序", note: "读诗、练习、与诗人对话。这是我从策划到上线完成的微信小程序。" },
  { id: "wechat-operations", sign: "公众号运营", title: "诗行小筑", note: "把对诗词的兴趣延伸到内容运营。这里也收着我在校园和机构参与过的公众号工作。" },
];

// Draw a message in flight as the path reaches the notice project.
const stars = [[11, 114], [69, 61], [124, 85], [190, 57], [288, 120], [351, 11], [235, 86], [238, 120], [259, 101]];

function SkyLetter() {
  return (
    <svg className="trail-dipper" viewBox="0 0 366 136" fill="none" aria-hidden="true">
      <polyline points={[...stars.slice(0, 6), stars[3], stars[6], stars[7], stars[8], stars[5], stars[6]].map(point => point.join(",")).join(" ")} pathLength={1} />
      {stars.map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r={i % 3 ? 7 : 10} opacity=".17" />
          <path d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10" />
          <circle r={i % 3 ? 2.7 : 3.6} />
        </g>
      ))}
    </svg>
  );
}

export function Journey() {
  return <>
    <section id="journey-title" aria-labelledby="journey-heading">
      {createElement("hike-tour", {},
        <div className="trail-art" aria-hidden="true">{stops.map(s => <i key={s.slug} data-scenery={s.slug} />)}</div>,
        <SkyLetter />,
        <div className="trail-overview" hidden><svg aria-hidden="true" className="atlas-line" viewBox="0 0 800 600" preserveAspectRatio="none"><path d="M184 540 C280 460 612 550 544 444 S100 456 184 348 S614 342 544 252 S125 267 184 156 S658 182 544 60"></path></svg><nav aria-label="山路全景"></nav></div>,
        <button className="trail-view" type="button" hidden aria-label="俯瞰整条山路" aria-pressed="false" title="俯瞰整条山路"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 19 9 5l6 10 3-5 5 9H1ZM6 11l3 1 2-3"/></svg></button>,
        <div className="hike-heading"><h2 id="journey-heading">我走过的路</h2><span>向下滑动，和我一起走</span></div>,
        <div className="hike-stations" aria-live="polite" aria-atomic="true">{stops.map((s,i) =>
          <article id={"stop-" + s.slug} key={s.slug} data-place={s.place} hidden={i !== 0}>
            <div className="hike-caption"><p>{s.place}</p><h3>{s.title}</h3><p>{s.note}</p></div>
            <Link className="hike-sign" href={"href" in s ? s.href : "/" + s.slug}>{s.sign} <span aria-hidden="true">↗</span></Link>
          </article>)}</div>,
        <div className="hike-console" hidden>
          <button type="button" data-back="" aria-label="回到上一站" disabled>←</button>
          <nav className="hike-index" aria-label="选择徒步站点">{stops.map((s,i) =>
            <button type="button" key={s.slug} data-stop={i} aria-label={"前往" + s.place + " · " + s.sign} aria-current={i === 0 ? "step" : undefined}>{String(i+1).padStart(2,"0")}</button>)}</nav>
          <button type="button" data-next="">继续前进 <span aria-hidden="true">→</span></button>
        </div>,
        <noscript><nav className="hike-basic">{stops.map(s=><Link key={s.slug} href={"href" in s ? s.href : "/" + s.slug}>{s.sign}</Link>)}</nav></noscript>)}
    </section>
    <TrailEngine />
  </>;
}

export function WorkAtlas() {
  return (
    <section className="work-atlas" id="work-atlas" aria-labelledby="atlas-title">
      <div className="atlas-heading"><p><i>03</i> / 作品地图</p><h2 id="atlas-title">沿途完成的事</h2><p>选一块路牌，翻开对应的作品。</p></div>
      {createElement("work-map", {},
        <svg aria-hidden="true" className="atlas-line" viewBox="0 0 800 600" preserveAspectRatio="none"><path d="M260 515 C90 440 496 497 428 340 S65 340 203 205 S656 216 575 62" /></svg>,
        <nav aria-label="作品路牌" className="atlas-signs">{works.map((w,i) =>
          <a key={w.id} className="hike-sign" data-pin={i} href={w.href ?? "/projects#" + w.id}><small>0{i+1}</small> {w.sign}</a>)}</nav>,
        <div className="atlas-paper" aria-live="polite">{works.map((w,i)=>
          <article key={w.id} hidden={i!==0}><p className="atlas-leaf">作品手记　/　0{i+1}</p><h3>{w.title}</h3><p>{w.note}</p>
          <Link href={w.href ?? "/projects#" + w.id}>打开作品 <span aria-hidden="true">↗</span></Link></article>)}</div>)}
    </section>
  );
}
