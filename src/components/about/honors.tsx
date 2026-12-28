import { honors } from "@/content";
import { Section } from "@/components/ui/section";

export function Honors() {
  return (
    <Section
      id="honors"
      eyebrow="荣誉奖项"
      title="用结果证明实力"
      description="覆盖技术竞赛、学业荣誉、创新创业多个维度，按含金量与岗位相关性排序。"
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
