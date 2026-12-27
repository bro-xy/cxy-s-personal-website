import type { Metadata } from "next";
import Image from "next/image";
import { ChapterPass, PageHeader, ChapterPhoto } from "@/components/page-header";
import { ActivityLog } from "@/components/activities/activity-log";
import { Container } from "@/components/ui/container";
import { otherWorks, recentActivities, type OtherWork } from "@/content";

export const metadata: Metadata = {
  title: "兼职与副业",
  description: "陈熙雅的现场督导记录、SPIKE 编程课、家教辅导、1688 相框小店和采购助理经历。",
};

function PhotoStory({ work }: { work: OtherWork }) {
  const { id, title, description, photos, feedback, href } = work;
  const visible = feedback ? 1 : href ? 3 : 4;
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
          {photos.map(({ src, alt }, i) => feedback && i === 1 ? (
            <figure className="story-quote" key={src}>
              <blockquote>“{feedback}”</blockquote>
              <figcaption>家长反馈 <a className="story-link" href={src} data-photo={alt}>查看原话 ↗</a></figcaption>
            </figure>
          ) : (
            <a key={src} href={src} data-photo={alt} hidden={i >= visible} aria-label={`放大 · ${alt}`}>
              {i < visible && <Image src={src} alt={alt} width={600} height={450}
                sizes={href ? "(max-width:760px) 30vw, 190px" : "(max-width:760px) 90vw, 450px"} />}
              {href && i === visible - 1 && photos.length > visible && (
                <span className="photo-total">共 {photos.length} 张</span>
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
      <PageHeader scene="activities" eyebrow="兼职与副业" title="在活动现场"
        description="周末，我常在上海做现场督导。有时在车展迎接第一批观众，有时在后台陪孩子们等着上场。"
        links={[["督导记录","activity-log"],["SPIKE 课堂","spike"],["家教辅导","tutoring"],["相框小店","shop"]]}
      >
        <ChapterPhoto src="/images/activities/glc/03.webp" alt="广富林的户外汽车展台" caption="广富林户外车展 · 现场督导" />
      </PageHeader>
      <Container className="pb-20">
        <ActivityLog activities={recentActivities} />
        <section id="side-work" aria-labelledby="side-work-title">
          <h2 id="side-work-title">现场之外，我还在做这些</h2>
          <div className="story-spread">
            {otherWorks.map(work => <PhotoStory key={work.id} work={work} />)}
          </div>
        </section>
      </Container>
      <ChapterPass next="contact" />
    </>
  );
}
