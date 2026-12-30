import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { aiProjects, competitionWorks } from "@/content";

export function SelectedWorks() {
  return (
    <>
      <Section eyebrow="AI 项目" index="04" title="从三个问题开始">
        <div className="grid gap-5 md:grid-cols-3">
          {aiProjects.map((item) => (
            <Reveal key={item.title}>
              <Card className="h-full overflow-hidden">
                <div className="flex aspect-[3/2] gap-1 overflow-hidden bg-surface-2">
                  {item.screens.map(({ src, alt }) => (
                    <a
                      key={src}
                      href={`/images/ai-previews/${src}.webp`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative flex-1"
                      aria-label={`查看${alt}大图`}
                    >
                      <Image src={`/images/ai-previews/${src}.webp`} alt={alt} fill
                        sizes="(max-width: 768px) 90vw, 360px" className="object-contain" />
                    </a>
                  ))}
                </div>
                <div className="p-6">
                  <p className="font-mono text-xs text-dim">{item.stage}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-4 text-sm font-semibold">{item.question}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section eyebrow="竞赛作品" index="05" title="2026 年中国大学生计算机设计大赛"
        description="和两位队友一起，我们用一堂微课讲杜甫，用一部动画讲赵州桥。">
        <div className="grid gap-5 md:grid-cols-2">
          {competitionWorks.map((work) => (
            <Reveal key={work.title}>
              <Card className="flex h-full flex-col overflow-hidden">
                <Image src={work.poster} alt={work.title} width={960} height={540}
                  sizes="(max-width: 768px) 90vw, 540px" className="aspect-video w-full object-cover" />
                <div className="flex flex-1 flex-col items-start p-6">
                  <p className="text-sm text-muted">{work.format} · <strong className="text-foreground">{work.awards}</strong></p>
                  <h3 className="mt-3 font-display text-xl font-semibold">{work.title}</h3>
                  <p className="mb-5 mt-3 text-sm leading-relaxed text-muted">{work.detail}</p>
                  <a href={work.url} target="_blank" rel="noopener noreferrer"
                    aria-label={`在哔哩哔哩观看${work.title}`}
                    className="mt-auto inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                    在哔哩哔哩观看 <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
