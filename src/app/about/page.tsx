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
    "陈熙雅，上海第二工业大学软件工程专业在读。正在实习做软件测试、学习 AI，周末做活动督导、教 SPIKE 编程和做家教。",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader scene="about"
        eyebrow="关于我"
        title={<>你好，<wbr /><span className="brush-text">我是陈熙雅。</span></>}
        links={[["个人优势","strengths"],["能力雷达","skills"],["经历","journey"],["获奖","honors"]]}
        description="我在上海第二工业大学读软件工程。周中是软件测试实习生，周末在活动现场做督导，也教 SPIKE 编程、做家教。最近在学 AI，正在做一个叫「煎职」的兼职报名系统。"
      >
        <ChapterPhoto src="/images/avatar/about-08.jpg" alt="站在山上眺望群峰的陈熙雅" />
      </PageHeader>
      <Container className="pb-20">
        <Intro />
      </Container>
      <Skills />
      <Journey />
      <Honors />
      <ChapterPass next="projects" />
    </>
  );
}
