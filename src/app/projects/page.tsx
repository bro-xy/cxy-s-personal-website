import type { Metadata } from "next";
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
        links={[["视频作品","video-works"],["项目测试","project-testing"],["项目开发","project-development"],["公众号运营","wechat-operations"]]}
        description="这里有我独立开发的古诗词小程序、获奖微课，也有在企业项目中做需求对接和测试的记录。"
      >
        <ProjectCover />
      </PageHeader>

      <nav className="practice-crosslink" aria-label="近期项目">
        <a href="/activities#ai-projects">近期 AI 实践 · 天文馆研学与测试工作台 <span aria-hidden>↗</span></a>
      </nav>
      <VideoWorks />

      {/* 企业项目 */}
      <Section
        id="project-testing"
        eyebrow="项目测试"
        title="从需求到上线的全流程"
        description="在阙天商务实习时，我参与了两套医药行业系统的 Web 功能测试。一套要核准销量，另一套要跟踪订单、审批和返利。"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {enterpriseProjects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      <FeaturedProject />
      <ContentOps />
      <ChapterPass next="activities" />
    </>
  );
}
