import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { ActivityCard } from "@/components/activities/activity-card";
import { activities, otherWorks } from "@/content";

export const metadata: Metadata = {
  title: "兼职活动",
  description:
    "周中深耕职场，周末解锁多重身份：从奔驰试驾、上海马拉松到 SMG 露营、陀螺挑战赛，在真实大型活动中打磨统筹能力。",
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="兼职活动"
        title="周中深耕，周末解锁多重身份"
        description="从大型赛事到品牌活动，从现场执行到全局督导，在不同场景中打磨统筹能力与临场应变力。"
      />

      <Section
        eyebrow="活动统筹经历"
        index="01"
        title="从奔驰到马拉松，在真实场景中打磨执行力"
        description={`我在上海参与了 ${activities.length} 项活动，涵盖品牌展会、发布庆典、体育赛事和文娱研学。车展要协调试驾，比赛要守住每个点位，演出要让孩子们按时上台。`}
      >
        <div className="grid gap-5 md:grid-cols-2">
          {activities.map((activity, i) => (
            <Reveal key={activity.slug} delay={(i % 2) * 0.08}>
              <ActivityCard activity={activity} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 其他兼职 */}
      <Section
        eyebrow="其他兼职实践"
        index="02"
        title="每一个身份都在积累"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {otherWorks.map((work, i) => (
            <Reveal key={work.title} delay={i * 0.08}>
              <Card className="h-full p-6">
                <h3 className="font-display text-lg font-semibold">
                  {work.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {work.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
