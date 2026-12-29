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
    "陈熙雅，上海第二工业大学软件工程专业在读。目前专注软件测试和兼职督导。",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader scene="about"
        eyebrow="关于我"
        title={<>你好，<wbr /><span className="brush-text">我是陈熙雅。</span></>}
        links={[["个人优势","strengths"],["能力雷达","skills"],["经历","journey"],["获奖","honors"]]}
        description="我在上海第二工业大学读软件工程。周中做软件测试，周末做兼职督导，常在展台、赛场和演出后台之间穿梭。"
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
