import Image from "next/image";
import Link from "next/link";
import { videoWorks, type VideoWork } from "@/content";

function Film({ work }: { work: VideoWork }) {
  if (work.video) {
    return <video className="lesson-film" controls playsInline preload="none" src={work.video} poster={work.poster} aria-label={work.title}>
      {work.captions && <track kind="captions" label="简体中文" srcLang="zh-CN" src={work.captions} default />}
    </video>;
  }
  return (
    <a className="lesson-film" href={work.watchUrl} target="_blank" rel="noreferrer" aria-label={`在哔哩哔哩观看${work.title}`}>
      {work.poster && <Image src={work.poster} alt={work.title + "封面"} width={960} height={540} sizes="(max-width:800px) 92vw, 600px" />}
      <span><i aria-hidden="true" />观看{work.format}</span>
    </a>
  );
}

export function VideoWorks() {
  const [lesson, animation] = videoWorks;
  return (
    <section id="video-works" className="work-chapter" aria-labelledby="lesson-title">
      <div className="lesson-spread">
        <div className="lesson-title">
          <p className="work-label">2026 中国大学生计算机设计大赛</p>
          <h2 id="lesson-title">{lesson.title}</h2>
          <p className="prize">微课　/　{lesson.awards.join(" · ")}</p>
        </div>
        <Film work={lesson} />
        <div className="lesson-text">
          <p>{lesson.overview}</p>
          <p>我担任微课负责人，和两位队友一起制作视频，也独立开发了配套小程序，负责公众号的选题、撰稿和排版。</p>
        </div>
      </div>
      <div className="teaching" id="teaching">
        <div className="teaching-intro">
          <h3>三合一教学</h3>
          <a className="paper-link" data-view="三合一教学设计" href="/images/competition/lesson.webp">查看教学设计图 ↗</a>
        </div>
        <ol>
          <li>
            <span>01　课前</span>
            <h4>读公众号，走近杜甫</h4>
            <p>学生先在「诗行小筑」读杜甫的生平和安史之乱的故事，带着问题走进成都草堂。课后还能回到公众号找习题、读拓展文章、留言提问。</p>
            <Link href="/projects#wechat-operations">看「诗行小筑」 ↘</Link>
          </li>
          <li>
            <span>02　课中</span>
            <h4>看微课，画情感曲线</h4>
            <p>从“卷、飞、洒”三个字读出风势，跟着水墨动画看秋风卷茅、群童抱茅、风雨夜寒。学生边读边画，找到杜甫从自家屋破想到天下寒士的转折。</p>
            <a href={lesson.watchUrl} target="_blank" rel="noreferrer">在哔哩哔哩观看微课 ↗</a>
          </li>
          <li>
            <span>03　课后</span>
            <h4>用小程序，问一问杜甫</h4>
            <p>学生能向 AI 杜甫自由提问，从基础、进阶到拔高，做选择、默写和赏析，答完就能看解析。也可以玩贪吃蛇，按诗句顺序吃掉汉字。</p>
            <Link href="/projects#project-development">体验「古诗词练习」 ↘</Link>
          </li>
        </ol>
        <figure className="trial">
          <a data-view="微课中的情感曲线" href="/images/competition/curve.webp">
            <Image src="/images/competition/curve.webp" alt="水墨微课中的情感曲线，从秋风卷茅到心怀天下" width={774} height={438} unoptimized />
          </a>
          <figcaption>
            <h4>在洞泾学校试讲</h4>
            <p>在上海市松江区洞泾学校，我们带着学生把四次情感转折画在同一条曲线上。课后，团队结合课堂问答和问卷反馈，调整了微课的讲解。</p>
          </figcaption>
        </figure>
      </div>
      <article className="lesson-spread bridge" id="animation">
        <div className="lesson-title">
          <p className="work-label">中国大学生计算机设计大赛 · 2026</p>
          <h2>{animation.title}</h2>
          <p className="prize">数媒动漫与短片　/　{animation.awards.join(" · ")}</p>
        </div>
        <Film work={animation} />
        <div className="lesson-text">
          <p>{animation.overview}</p>
          <p className="credit">三人团队 · 我参与动画制作</p>
          <a className="paper-link" href={animation.watchUrl} target="_blank" rel="noreferrer">在哔哩哔哩观看动画 ↗</a>
        </div>
      </article>
    </section>
  );
}
