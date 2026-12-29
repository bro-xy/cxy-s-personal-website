import type { Metadata } from "next";
import { stationLabel } from "@/content/trail";
import { createElement } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { ChapterPass } from "@/components/page-header";
import { RidgeAmbient } from "@/components/ridge-ambient";

const description = "我正在学 AI，最近把活动督导的排班经验做成了「煎职」。这里可以试选班次，也能看到测试工作台、上海天文馆研学护照和 AI 诗人对话。";

export const metadata: Metadata = {
  title: "AI 项目经验",
  description,
  openGraph: { title: "陈熙雅 · 煎职与我的 AI 项目", description, locale: "zh_CN" },
};

const cases = [
  {
    id: "notice", tab: "煎职", name: <><span>煎职</span>兼职报名与排班系统</>,
    stage: "毕业设计 · V2.6 交互原型",
    question: "活动招两天，我只去一天行吗？",
    detail: "做督导时，一条群通告里常常有好几天的班，时间和名额还不一样。我想让领队贴一次通告就能逐日排班，也让兼职的同学一眼看出哪天能去。",
    check: "我用 AI 辅助梳理报名规则、搭建原型，再切换到领队端做测试。比如同一个人报了两场活动，时间有重叠，系统能不能在录用前提醒我？",
    note: "原型使用模拟数据，按本地规则解析通告。试选班次不会提交报名。",
    screens: ["通告大厅", "发布通告", "核对班次", "按日录用", "兼职圈"],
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
    question: "一张研学护照，怎样带学生走完三个展区？",
    detail: "我参与开发《星际寻梦》互动研学护照，用 AI 辅助把课程内容做成观察任务。学生带着护照走过三个展区的 13 个观察站，沿途有 65 道挑战题。",
    check: "我顺着学生的操作检查每一步。比如移动月球后，画面里的月相有没有跟着变？答题后的提示，能不能引导学生回到展品前再看一眼？",
    note: "完整网页预览，包含模拟设备和演示面板。",
    screens: ["探索封面", "转一转北斗七星", "月相放映机"],
  },
];

function ShiftExample() {
  const rate = 250;
  return createElement("shift-example", { "data-rate": rate },
    <fieldset>
      <legend>试选班次<span>上海文创展 · 签到协助</span></legend>
      {[
        { day: "1 月 16 日", hours: "09:00–18:00", spots: 4 },
        { day: "1 月 17 日", hours: "09:00–15:00", spots: 3 },
      ].map(({ day, hours, spots }, index) => (
        <label key={day}>
          <input type="checkbox" defaultChecked={index === 0} value={day} />
          <strong>{day}</strong><span>{hours}</span><span>招 {spots} 人</span>
        </label>
      ))}
      <div><span>{rate} 元 / 天 · 包午餐</span><output aria-live="polite" hidden /></div>
    </fieldset>
  );
}

function Preview({ item }: { item: typeof cases[number] }) {
  const phone = item.id === "notice";
  return createElement("case-reader", { role: "region", "aria-label": item.tab + "界面预览" },
    phone && <div className="case-steps" role="group" aria-label="选择煎职原型界面" hidden>
      {item.screens.map(label => <button type="button" key={label} data-slide="">{label}</button>)}
    </div>,
    <div className="case-window" tabIndex={0} aria-label="左右滑动或按方向键查看界面">
      {item.screens.map((label, i) => {
        const src = `/images/ai-previews/${phone ? "jianzhi" : item.id}-${i+1}.webp`;
        return (
          <a href={src} key={label} data-name={label} aria-label={`放大查看${label}`}>
            <Image src={src} alt={item.tab + " · " + label} width={phone ? 780 : 1440} height={phone ? 1688 : 960}
              loading={phone && i === 0 ? "eager" : "lazy"}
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
            <h1>我的 AI 学习手记</h1>
            <p>我在学着用 AI 做项目。最近做的「煎职」，灵感来自周末当督导时，手机里那一长串报名消息。</p>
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
              {item.id === "notice" && <ShiftExample />}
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
