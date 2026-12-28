import { createElement } from "react";
import Script from "next/script";
import { supervision, type Activity } from "@/content";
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
            <h2 id="activity-log-title">{preview ? "最近的督导工作" : "督导现场"}</h2>
            {!preview && <p aria-live="polite">{activities.length} 项</p>}
          </div>
          {!preview && (years.length > 1 || supervision.categories.length > 1) && (
            <div className="activity-filters" role="group" aria-label="按活动类型或年份筛选" hidden>
              {["全部", ...supervision.categories].map((category, i) => (
                <button type="button" value={category} aria-pressed={i === 0} key={category}>{category}</button>
              ))}
              <select aria-label="按年份查看督导经历" defaultValue="">
                <option value="">年份</option>
                {years.map(year => <option key={year} value={year}>{year} 年</option>)}
              </select>
            </div>
          )}
        </div>,
        <nav className="field-track" aria-label="选择督导项目" hidden>
          {activities.map((a) => (
            <button key={a.slug} type="button" data-year={yearOf(a)} data-category={a.category} data-label={a.shortName} data-slug={a.slug}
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
