import Image from "next/image";
import { basicInfo, intro, portrait, selfEvaluation, sideProjects } from "@/content";

export function Intro() {
  return (
    <section id="strengths" className="bio" aria-labelledby="bio-title">
      <div className="bio-head">
        <h2 id="bio-title">我的优势</h2>
        <p>软件测试和兼职督导，是我现在专注的两个方向。</p>
      </div>
      <div className="bio-portrait">
        <Image src={portrait} alt="陈熙雅的蓝底证件照" width={810} height={1110} sizes="(max-width: 760px) 27vw, 235px" />
      </div>
      <div className="bio-work">
        {intro.map(({ title, skill, detail, link, href }) => (
          <div className="bio-direction" key={title}>
            <h3>{title}</h3>
            <strong>{skill}</strong>
            <p>{detail}</p>
            <a href={href}>{link} <span aria-hidden>↗</span></a>
          </div>
        ))}
        <div><p>{sideProjects}</p></div>
        <nav className="profile-links" aria-label="项目经验">
          <a href="/ai#notice">煎职原型 ↗</a>
          <a href="/activities#spike">SPIKE 课堂 ↗</a>
          <a href="/activities#tutoring">家教反馈 ↗</a>
        </nav>
      </div>
      <div className="bio-more">
        <dl>
          {basicInfo.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <aside className="profile-aside">
          <strong>我的工作习惯</strong>
          <p>{selfEvaluation}</p>
        </aside>
      </div>
    </section>
  );
}
