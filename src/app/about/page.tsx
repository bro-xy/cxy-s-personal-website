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
        links={[["我的经历","journey"],["获奖经历","honors"],["技能","skills"]]}
        description="我在上海第二工业大学读软件工程。平时做项目、写小程序，周末去活动现场。有空的时候，我喜欢往山里走。"
      >
        <ChapterPhoto src="/images/avatar/about-08.jpg" alt="站在山上眺望群峰的陈熙雅" caption="生活相册 · 山间远眺" />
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
