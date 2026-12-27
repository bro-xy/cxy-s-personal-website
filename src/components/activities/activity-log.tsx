import { createElement } from "react";
import Script from "next/script";
import type { Activity } from "@/content";
import { ActivityCard } from "./activity-card";
import "../../../public/journal/field.css";

const yearOf = (activity: Activity) => (activity.sortDate ?? activity.period).match(/^\d{4}/)?.[0] ?? "";

export function ActivityLog({ activities, preview = false }: {
  activities: Activity[];
  preview?: boolean;
}) {
  if (!activities.length) return null;
  const years = [...new Set(activities.map(yearOf).filter(Boolean))];

  return (
    <section id={preview ? "recent-field" : "activity-log"} className="field-records" aria-labelledby="activity-log-title">
      {createElement("field-journal", { "data-mode": preview ? "preview" : "full" },
        <div className="activity-log-heading">
          <div>
            <h2 id="activity-log-title">{preview ? "最近的兼职现场" : "兼职现场记录"}</h2>
            {!preview && <p aria-live="polite">{activities.length} 场活动 · 现场督导</p>}
          </div>
          {!preview && years.length > 1 && (
            <div className="activity-filters" role="group" aria-label="按年份筛选" hidden>
              {["全部", ...years].map((year, i) => (
                <button type="button" value={year} aria-pressed={i === 0} key={year}>{year}</button>
              ))}
            </div>
          )}
        </div>,
        <nav className="field-track" aria-label="选择兼职现场" hidden>
          {activities.map((a) => (
            <button key={a.slug} type="button" data-year={yearOf(a)} data-label={a.shortName} data-slug={a.slug}
              title={a.name} aria-label={`${a.period} ${a.name}`}>
              <time>{a.period.split(" - ")[0]}</time>
              <span>{a.name}</span>
              <i aria-hidden="true">↗</i>
            </button>
          ))}
        </nav>,
        <div className="field-binding">
          {activities.map((activity) => (
            <ActivityCard key={activity.slug} activity={activity} preview={preview} />
          ))}
          <div className="field-turn" hidden>
            <button type="button" data-earlier="" aria-label="上一场活动">←</button>
            <output aria-live="polite" />
            <button type="button" data-later="" aria-label="下一场活动">→</button>
          </div>
        </div>,
        <dialog className="field-zoom" aria-label="查看照片">
          <button type="button" data-close="" aria-label="关闭大图">×</button>
          <button type="button" data-backward="" aria-label="上一张照片">←</button>
          <button type="button" data-onward="" aria-label="下一张照片">→</button>
          <p aria-live="polite" />
        </dialog>
      )}
      <Script src="/journal/field.js" strategy="afterInteractive" />
    </section>
  );
}
