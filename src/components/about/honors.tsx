import { honors } from "@/content";
import { Section } from "@/components/ui/section";

export function Honors() {
  return (
    <Section
      id="honors"
      eyebrow="荣誉奖项"
      title="竞赛与荣誉"
      description="从软件测试、计算机设计到创新创业，这些是我在校期间参与的比赛与获得的荣誉。"
    >
      <ol className="distinctions">
        {honors.map(h => (
          <li key={h.title} data-level={h.level}>
            <time>{h.year}</time><strong>{h.title}</strong><span>{h.level}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
