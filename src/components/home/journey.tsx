import { createElement } from "react";
import Link from "next/link";
import { TrailEngine } from "./trail-engine";
import "../../../public/trail/journey.css";

const stops = [
  { slug: "about", place: "林口晨光", title: "从山口出发。", note: "我是陈熙雅。趁山里的雾还没散，一起走一段吧。", sign: "关于我" },
  { slug: "projects", place: "雪岭湖畔", title: "山背后，有一片湖。", note: "走到开阔的地方，停下来看看我做过的小程序、微课和项目。", sign: "项目与作品" },
  { slug: "activities", place: "林间木桥", title: "在路上遇见人。", note: "周末常在赛事、车展和研学活动做督导。换一个现场，就遇见一群新朋友。", sign: "兼职活动" },
  { slug: "contact", place: "山顶暮色", title: "一起看看日落。", note: "路走到这里，正好聊两句。你也可以在这里找到我的联系方式和简历。", sign: "联系我" },
];

const works = [
  { id: "video-works", sign: "微课与影像", title: "微课与动画", note: "《茅屋为秋风所破歌》把公众号、视频和小程序串成一堂课。它和动画《赵州匠魂》都获得了全国三等奖。" },
  { id: "project-testing", sign: "测试项目", href: "/testing", title: "IMS 销量报表系统", note: "报表上的销量是怎么算出来的？我从原始数据算起，用 Excel 逐项核对了 50+ 项核心指标。" },
  { id: "project-development", sign: "小程序开发", title: "古诗词练习小程序", note: "读诗、练习、与诗人对话。这是我从策划到上线完成的微信小程序。" },
  { id: "wechat-operations", sign: "公众号运营", title: "诗行小筑", note: "把对诗词的兴趣延伸到内容运营。这里也收着我在校园和机构参与过的公众号工作。" },
];

export function Journey() {
  return <>
    <section id="journey-title" aria-labelledby="journey-heading">
      {createElement("hike-tour", {},
        <div className="trail-art" aria-hidden="true"><i></i><i></i><i></i><i></i></div>,
        <div className="trail-overview" hidden><svg aria-hidden="true" className="atlas-line" viewBox="0 0 800 600" preserveAspectRatio="none"><path d="M260 515 C90 440 496 497 428 340 S65 340 203 205 S656 216 575 62"></path></svg><nav aria-label="山路全景"></nav></div>,
        <button className="trail-view" type="button" hidden aria-label="俯瞰整条山路" aria-pressed="false" title="俯瞰整条山路"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 19 9 5l6 10 3-5 5 9H1ZM6 11l3 1 2-3"/></svg></button>,
        <div className="hike-heading"><h2 id="journey-heading">我走过的路</h2><span>向下滑动，和我一起走</span></div>,
        <div className="hike-stations" aria-live="polite" aria-atomic="true">{stops.map((s,i) =>
          <article id={"stop-" + s.slug} key={s.slug} data-place={s.place} hidden={i !== 0}>
            <div className="hike-caption"><p>{s.place}</p><h3>{s.title}</h3><p>{s.note}</p></div>
            <Link className="hike-sign" href={"/" + s.slug}>{s.sign} <span aria-hidden="true">↗</span></Link>
          </article>)}</div>,
        <div className="hike-console" hidden>
          <button type="button" data-back="" aria-label="回到上一站" disabled>←</button>
          <nav className="hike-index" aria-label="选择徒步站点">{stops.map((s,i) =>
            <button type="button" key={s.slug} data-stop={i} aria-label={"前往" + s.place} aria-current={i === 0 ? "step" : undefined}>{String(i+1).padStart(2,"0")}</button>)}</nav>
          <button type="button" data-next="">继续前进 <span aria-hidden="true">→</span></button>
        </div>,
        <noscript><nav className="hike-basic">{stops.map(s=><Link key={s.slug} href={"/"+s.slug}>{s.sign}</Link>)}</nav></noscript>)}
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
