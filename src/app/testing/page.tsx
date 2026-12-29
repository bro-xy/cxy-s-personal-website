import type { Metadata } from "next";
import { stationLabel } from "@/content/trail";
import { createElement } from "react";
import Link from "next/link";
import Script from "next/script";
import { ChapterPass } from "@/components/page-header";
import { RidgeAmbient } from "@/components/ridge-ambient";
import { ProjectCard } from "@/components/projects/project-card";
import { enterpriseProjects } from "@/content";

const description = "我在阙天商务参与了 IMS 销量报表系统和经销商管理平台的测试，累计设计 800+ 条测试用例。";

export const metadata: Metadata = {
  title: "测试项目",
  description,
  openGraph: { title: "陈熙雅｜软件测试项目", description, locale: "zh_CN" },
};

export default function TestingPage() {
  return (
    <>
      <RidgeAmbient />
      <header className="route-chapter field-header project-sky testing-sky" data-stop="testing">
        {createElement("journal-scene", { kind: "testing" },
          <div className="project-heading">
            <p>{stationLabel("testing").join(" / ")} · 陈熙雅</p>
            <h1>测试项目</h1>
            <p>在阙天商务实习时，我参与了两个医药行业系统的测试，共设计 <strong>800+ 条测试用例</strong>。</p>
          </div>
        )}
      </header>
      <div className="project-book testing-book">
        <nav aria-label="测试项目目录">
          {enterpriseProjects.map(project => (
            <a href={"#" + project.slug} key={project.slug}>{project.name} <span aria-hidden>↓</span></a>
          ))}
        </nav>
        {enterpriseProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} number={i + 1} />
        ))}
        <nav className="testing-more" aria-label="更多测试相关内容">
          <Link href="/ai#testing">AI 辅助测试工作台原型 ↗</Link>
          <Link href="/contact#resumes">查看简历 ↗</Link>
        </nav>
      </div>
      <Link className="field-return" href="/#stop-testing">← 回到这段山路</Link>
      <ChapterPass next="ai" />
      <Script src="/journal/scenes.js" strategy="afterInteractive" />
    </>
  );
}
