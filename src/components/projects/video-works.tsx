import Image from "next/image";
import { videoWorks } from "@/content";
import { Container } from "@/components/ui/container";

export function VideoWorks() {
  return (
    <section id="video-works" className="festival" aria-labelledby="film-title">
      <Container>
        <p className="festival-year">2026　中国大学生计算机设计大赛</p>
        <h2 id="film-title">一首诗，一座桥</h2>
        <div className="film-program">
          {videoWorks.map(work => (
            <article key={work.title}>
              {work.video ? (
                <video controls playsInline preload="none" src={work.video} poster={work.poster} aria-label={work.title}>
                  {work.captions && <track kind="captions" label="简体中文" srcLang="zh-CN" src={work.captions} default />}
                </video>
              ) : work.poster && (
                <a className="film-cover" href={work.watchUrl} target="_blank" rel="noreferrer" aria-label={`在哔哩哔哩观看${work.title}`}>
                  <Image src={work.poster} alt={work.title + "作品画面"} width={960} height={540} sizes="(max-width:760px) 90vw, 540px" />
                  <span aria-hidden="true">▶</span>
                </a>
              )}
              <p className="film-award">{work.format}　/　{work.awards.join(" · ")}</p>
              <h3>{work.title}</h3>
              <p className="film-role">{work.role}</p>
              <p>{work.overview}</p>
              {work.watchUrl && (
                <a className="film-play" href={work.watchUrl} target="_blank" rel="noreferrer">
                  在哔哩哔哩观看{work.format} <span aria-hidden>↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
