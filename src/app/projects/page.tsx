import type { Metadata } from "next";
import Script from "next/script";
import { ChapterPass, PageHeader, ProjectCover } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { ProjectCard } from "@/components/projects/project-card";
import { FeaturedProject } from "@/components/projects/featured-project";
import { ContentOps } from "@/components/projects/content-ops";
import { VideoWorks } from "@/components/projects/video-works";
import { enterpriseProjects } from "@/content";

export const metadata: Metadata = {
  title: "作品集",
  description:
    "陈熙雅的作品集，收录计算机设计大赛获奖视频、企业项目、独立开发小程序和公众号作品。",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader scene="projects"
        eyebrow="作品集"
        title="项目与作品"
        links={[["微课与动画","video-works"],["小程序","project-development"],["公众号","wechat-operations"],["软件测试","project-testing"]]}
        description="从杜甫的一首诗出发，我和队友做了微课，也把课堂延伸到了小程序和公众号。"
      >
        <ProjectCover />
      </PageHeader>

      <VideoWorks />
      <FeaturedProject />
      <ContentOps />

      {/* 企业项目 */}
      <Section
        id="project-testing"
        eyebrow="企业项目"
        title="软件测试"
        description="在阙天商务实习时，我参与了两套医药行业系统的 Web 功能测试。一套要核准销量，另一套要跟踪订单、审批和返利。"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {enterpriseProjects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <nav className="practice-crosslink" aria-label="近期项目">
          <a href="/ai#testing">查看 AI 辅助测试工作台 <span aria-hidden>↗</span></a>
        </nav>
      </Section>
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
