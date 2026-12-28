import type { Metadata } from "next";
import { ChapterPass, PageHeader, ChapterPhoto } from "@/components/page-header";
import { Container } from "@/components/ui/container";
import { Intro } from "@/components/about/intro";
import { Journey } from "@/components/about/journey";
import { Honors } from "@/components/about/honors";
import { Skills } from "@/components/about/skills";

export const metadata: Metadata = {
  title: "关于我",
  description:
    "陈熙雅，软件工程在读。在项目管理、软件测试、内容运营和活动现场积累经验，也在继续尝试新的方向。",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader scene="about"
        eyebrow="关于我"
        title={<>你好，<wbr /><span className="brush-text">我是陈熙雅。</span></>}
        links={[["个人优势","strengths"],["经历","journey"],["获奖","honors"],["技能","skills"]]}
        description="周中跟项目、做测试，周末在上海做活动督导。我擅长把流程拆成明确的分工，和不同团队一起把事情做到收尾。"
      >
        <ChapterPhoto src="/images/avatar/about-08.jpg" alt="站在山上眺望群峰的陈熙雅" />
      </PageHeader>
      <Container className="pb-20">
        <Intro />
      </Container>
      <Journey />
      <Honors />
      <Skills />
      <ChapterPass next="projects" />
    </>
  );
}
