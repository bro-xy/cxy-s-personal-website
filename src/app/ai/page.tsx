import type { Metadata } from "next";
import { stationLabel } from "@/content/trail";
import { createElement } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { ChapterPass } from "@/components/page-header";
import { RidgeAmbient } from "@/components/ridge-ambient";

export const metadata: Metadata = {
  title: "AI 项目经验",
  description: "陈熙雅的兼职通告系统、AI 辅助测试工作台、上海天文馆研学护照和古诗词练习小程序。",
};

const cases = [
  {
    id: "notice", tab: "兼职通告", name: <><span>兼职通告智能解析</span><span>与报名管理系统</span></>,
    stage: "毕业设计 · V2.2 交互原型",
    question: "一条通告招好几天，能不能只报其中一天？",
    detail: "做督导时，我经常要从群消息里逐日核对时间、人数和工资。我用 AI 帮我整理不同的报名规则，分别做出领队和兼职人员的操作原型。领队粘贴通告后按天复核，成员能看到哪些日期可以分开报名。",
    check: "我会核对每天的时段和名额，还要检查几天合计的报酬有没有被误算成日薪。",
    note: "当前原型用本地规则解析演示通告，大模型接入仍在规划中。",
    screens: ["成员端 · 通告大厅", "领队端 · 按日复核"],
  },
  {
    id: "testing", tab: "测试工作台", name: "AI 辅助测试工作台",
    stage: "软件测试 · 交互原型",
    question: "金额刚好等于预算，审批应该怎么走？",
    detail: "我用采购审批做了一套演示。先让 AI 帮我从需求里找出含糊的条件，再把申请人、系统和审批人的操作画成流程，逐步拆成可以验证的测试点。",
    check: "我把金额等于预算、超出预算、申请人自行审批等情况逐条对照需求原文。规则没写清的地方，先列出来请业务方确认。",
    note: "截图使用原型自带的演示数据。",
    screens: ["需求评审", "跨角色审批流程", "测试用例脑图"],
  },
  {
    id: "museum", tab: "天文馆研学", name: <><span>上海天文馆</span><span>《星际寻梦》</span></>,
    stage: "AI Passport · 开发预览",
    question: "换个角度，北斗七星还是一把勺子吗？",
    detail: "我参与开发互动研学护照，用 AI 辅助把课程内容做成可操作的观察任务。学生能转动北斗七星，看清星星之间的远近，也能移动月球，对照从地球上看到的月相。",
    check: "我会按学生的操作顺序，核对提示、画面变化和答题反馈。三个展区串起 13 个观察站、65 道挑战题。",
    note: "完整网页预览，包含模拟设备和演示面板。",
    screens: ["探索封面", "转一转北斗七星", "月相放映机"],
  },
];

function Preview({ item }: { item: typeof cases[number] }) {
  return createElement("case-reader", { role: "region", "aria-label": item.tab + "界面预览" },
    <div className="case-window" tabIndex={0} aria-label="左右滑动或按方向键查看界面">
      {item.screens.map((label, i) => {
        const src = `/images/ai-previews/${item.id}-${i+1}.webp`;
        return (
          <a href={src} key={label} data-name={label} aria-label={`放大查看${label}`}>
            <Image src={src} alt={item.tab + " · " + label} width={1440} height={960}
              unoptimized />
          </a>
        );
      })}
    </div>,
    <div className="case-controls" hidden>
      <button type="button" data-prev="" aria-label="上一张截图">←</button>
      <output aria-live="polite" />
      <button type="button" data-next="" aria-label="下一张截图">→</button>
    </div>,
    <dialog aria-label={item.tab + "完整截图"}>
      <div className="case-zoom" />
      <span className="zoom-hint" aria-hidden="true">轻点画面放大，再点还原</span>
      <div className="case-controls">
        <button type="button" data-prev="" aria-label="上一张大图">←</button>
        <output aria-live="polite" />
        <button type="button" data-next="" aria-label="下一张大图">→</button>
      </div>
      <button type="button" data-close="" aria-label="关闭大图">×</button>
    </dialog>
  );
}

export default function AIPage() {
  return (
    <>
      <RidgeAmbient />
      <header className="route-chapter field-header project-sky" data-stop="ai">
        {createElement("journal-scene", { kind: "ai" },
          <div className="project-heading">
            <p>{stationLabel("ai").join(" / ")} · 陈熙雅</p>
            <h1>我的 AI 项目经验</h1>
            <p>从兼职群里的一条通告，到软件测试里的一条审批规则。我用 AI 把想法做成原型，再拿工作中遇到的例子逐一验证。</p>
          </div>
        )}
      </header>
      <div className="project-book">
        <nav aria-label="AI 项目目录">
          {cases.map(item => <Link key={item.id} href={"/ai#" + item.id}>{item.tab}</Link>)}
          <Link href="/ai#poetry">诗人对话</Link>
        </nav>
        {cases.map((item, i) => (
          <article key={item.id} className="project-story" id={item.id}>
            <div className="case-name">
              <p><b>0{i+1}</b>{item.stage}</p>
              <h2>{item.name}</h2>
            </div>
            <Preview item={item} />
            <div className="case-notes">
              <h3>{item.question}</h3>
              <p>{item.detail}</p>
              <p>{item.check}</p>
              <small>{item.note}</small>
            </div>
          </article>
        ))}
        <article className="project-story poetry-story" id="poetry">
          <div className="case-name">
            <p><b>04</b>微信小程序 · 已上线</p>
            <h2><span>古诗词练习里的</span> <span>AI 诗人对话</span></h2>
          </div>
          <Link className="poetry-frame" href="/projects#project-development">
            <Image src="/images/miniapp/08-ai-chat.jpg" alt="古诗词练习小程序的 AI 对话界面" width={1206} height={2622} sizes="210px" />
          </Link>
          <div className="case-notes">
            <h3>读到一句不懂的诗，能不能直接问杜甫？</h3>
            <p>我独立策划、开发并上线了「古诗词练习」。学生读完《茅屋为秋风所破歌》，可以带着自己的问题进入 AI 诗人对话，再回到原诗练习、默写。</p>
            <Link href="/projects#project-development">查看完整小程序 ↗</Link>
          </div>
        </article>
      </div>
      <Link className="field-return" href="/#stop-ai">← 回到这段山路</Link>
      <ChapterPass next="contact" />
      <Script src="/journal/scenes.js" strategy="afterInteractive" />
      <Script src="/journal/cases.js" strategy="afterInteractive" />
    </>
  );
}
