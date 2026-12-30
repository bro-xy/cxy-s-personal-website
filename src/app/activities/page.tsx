import type { Metadata } from "next";
import Image from "next/image";
import { createElement } from "react";
import Script from "next/script";
import Link from "next/link";
import { RidgeAmbient } from "@/components/ridge-ambient";
import { ChapterPass } from "@/components/page-header";
import { ActivityLog } from "@/components/activities/activity-log";
import { Container } from "@/components/ui/container";
import { contact, otherWorks, portrait, recentActivities, site, supervision, type OtherWork } from "@/content";

const title = "陈熙雅｜上海活动督导";
const description = `${supervision.count} 项督导经历，涵盖展会、庆典、赛事和研学。负责人员安排、现场管控、销售对接及试驾邀请与引导。`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title, description, type: "profile", locale: "zh_CN",
    images: [{ url: portrait, alt: "陈熙雅", width: 810, height: 1110 }],
  },
};

function SupervisorHeader() {
  const facts = [
    [supervision.count, "项", "督导经历"],
    [supervision.categories.length, "类", "活动类型"],
  ] as const;
  return (
    <>
      <RidgeAmbient />
      <header className="field-header route-chapter supervisor-head" data-stop="activities">
        <div className="supervisor-profile">
          <div className="supervisor-id">
            <p>上海 <span aria-hidden>／</span> 活动督导</p>
            <h1>{site.name}</h1>
            <p>上海第二工业大学 · 软件工程</p>
          </div>
          {createElement("journal-scene", { kind: "activities" },
            <Image src={portrait} width={810} height={1110} alt="陈熙雅的蓝底证件照" sizes="(max-width:760px) 27vw, 270px" preload />
          )}
          <p className="supervisor-intro">
            在奔驰车展，我负责人员安排和现场管控，和销售老师对接试驾邀请与引导。在上海马拉松，我负责物资分发和秩序维护。
          </p>
          <dl className="supervisor-facts">
            {facts.map(([value, unit, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}<small>{unit}</small></dd></div>
            ))}
          </dl>
          <nav className="supervisor-actions" aria-label="督导经历和联系方式">
            <a href="#activity-log">看现场 <span aria-hidden>↓</span></a>
            <a href={`tel:${contact.phone}`}>电话联系 <span aria-hidden>↗</span></a>
            <a href="/contact#wechat">加微信 <span aria-hidden>↗</span></a>
          </nav>
        </div>
      </header>
      <Script src="/journal/scenes.js" strategy="afterInteractive" />
    </>
  );
}

function PhotoStory({ work }: { work: OtherWork }) {
  const { id, title, description, photos, feedback, href } = work;
  const visible = href ? 3 : 4;
  return (
    <article id={id} className="photo-story">
      <div className="story-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        {href && <a className="story-link" href={href} target="_blank" rel="noopener noreferrer">
          去 1688 逛逛 <span aria-hidden="true">↗</span>
        </a>}
      </div>
      {photos && (
        <div className="story-images">
          {feedback && (
            <figure className="tutor-feedback">
              <figcaption><strong>家长反馈</strong>期中考试后的微信节选</figcaption>
              <button className="feedback-chat" type="button" data-photo="家长反馈 · 微信节选"
                aria-haspopup="dialog" title="放大查看家长反馈">
                {feedback.map(({ src, height, alt }) => (
                  <Image key={src} src={src} alt={alt} width={858} height={height} unoptimized />
                ))}
              </button>
            </figure>
          )}
          {photos.map(({ src, alt }, i) => (
            <a key={src} href={src} data-photo={alt} hidden={i >= visible} aria-label={`放大 · ${alt}`}>
              {i < visible && <Image src={src} alt={alt} width={600} height={450}
                sizes={href ? "(max-width:760px) 30vw, 190px" : "(max-width:760px) 90vw, 450px"} />}
              {href && i === visible - 1 && photos.length > visible && (
                <span className="photo-total">更多款式</span>
              )}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default function ActivitiesPage() {
  return (
    <>
      <SupervisorHeader />
      <Container className="pb-20">
        <nav className="field-shortcuts" aria-label="兼职与副业目录">
          <a href="#activity-log">督导记录</a>
          <a href="#spike">编程课</a>
          <a href="#tutoring">家教</a>
          <a href="#shop">小店</a>
        </nav>
        <ActivityLog activities={recentActivities} />
        <section id="side-work" aria-labelledby="side-work-title">
          <h2 id="side-work-title">现场之外，我还在做这些</h2>
          <div className="story-spread">
            {otherWorks.map(work => <PhotoStory key={work.id} work={work} />)}
          </div>
        </section>
      </Container>
      <Link className="field-return" href="/#stop-activities">← 回到这段山路</Link>
      <ChapterPass next="testing" />
    </>
  );
}
