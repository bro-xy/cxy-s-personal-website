import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { ChapterPass, PageHeader, ProjectCover } from "@/components/page-header";
import { FeaturedProject } from "@/components/projects/featured-project";
import { ContentOps } from "@/components/projects/content-ops";
import { VideoWorks } from "@/components/projects/video-works";

export const metadata: Metadata = {
  title: "作品集",
  description:
    "陈熙雅的作品集，收录计算机设计大赛获奖视频、独立开发小程序和公众号作品。",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader scene="projects"
        eyebrow="作品集"
        title="项目与作品"
        links={[["三合一微课","video-works"],["动画","animation"],["小程序","project-development"],["公众号","wechat-operations"]]}
        description="从杜甫的一首诗出发，我和队友做了微课，也把课堂延伸到了小程序和公众号。"
      >
        <ProjectCover />
      </PageHeader>

      <VideoWorks />
      <FeaturedProject />
      <ContentOps />

      <nav id="project-testing" className="testing-link" aria-label="测试项目入口">
        <Link href="/testing">查看测试项目 <span aria-hidden>↗</span></Link>
      </nav>
      <dialog className="art-viewer" aria-label="作品大图">
        <div className="art-bar">
          <p aria-live="polite" />
          <button type="button" aria-label="关闭大图">×</button>
        </div>
        <div className="art-scroll" />
      </dialog>
      <Script src="/journal/folio.js" strategy="afterInteractive" />
      <ChapterPass next="activities" />
    </>
  );
}
