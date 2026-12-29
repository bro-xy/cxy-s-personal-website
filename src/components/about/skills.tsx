import { certificates, skillGroups } from "@/content";
import { Section } from "@/components/ui/section";
import { SkillRadar } from "./skill-radar";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="专业技能"
      title="我的能力雷达"
      description="我在需求评审时就开始梳理测试场景，上线后继续核对报表数据。我也用 Python、Requests 和 Pytest 搭建接口自动化测试框架，接入 Jenkins 持续集成。"
    >
      <div className="ability-spread">
        <figure className="radar-sheet">
          <SkillRadar />
          <figcaption>五项能力自评 · 满分 100</figcaption>
        </figure>
        <dl>
          {skillGroups.map(g => (
            <div key={g.category}>
              <dt>{g.category} <small>{g.level}</small></dt>
              <dd>{g.items.join(" · ")}</dd>
            </div>
          ))}
          <div><dt>证书</dt><dd>{certificates.join(" · ")}</dd></div>
        </dl>
      </div>
    </Section>
  );
}
