import Image from "next/image";
import { basicInfo, intro, portrait, selfEvaluation, sideProjects, supervision } from "@/content";

export function Intro() {
  return (
    <section id="strengths" className="bio" aria-labelledby="bio-title">
      <div className="bio-head">
        <h2 id="bio-title">我的优势</h2>
        <p>周中跟项目、做测试，周末在上海做活动督导。</p>
      </div>
      <div className="bio-portrait">
        <Image src={portrait} alt="陈熙雅的蓝底证件照" width={810} height={1110} sizes="(max-width: 760px) 27vw, 235px" />
      </div>
      <div className="bio-work">
        {intro.map(({ title, detail }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{detail}</p>
          </div>
        ))}
        <div><p>{sideProjects}</p></div>
        <nav className="profile-links" aria-label="了解我的工作">
          <a href="/activities">{supervision.count} 项督导经历 ↗</a>
          <a href="/activities#ai-projects">AI 项目实录 ↗</a>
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
