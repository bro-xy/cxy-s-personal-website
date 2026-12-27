import type { Activity } from "@/content";
import { ActivityPhotos } from "./activity-photos";

export function ActivityCard({ activity, preview }: { activity: Activity; preview: boolean }) {
  const { slug, period, role, name, summary, points, photos } = activity;
  return (
    <article className="field-leaf" data-entry={slug}>
      <ActivityPhotos name={name} photos={photos} />
      <div className="field-notes">
        <div className="field-date"><time>{period}</time><span>{role}</span></div>
        <h3>{name}</h3>
        {!preview && points.length ? (
          <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
        ) : <p>{summary}</p>}
        {preview && <a href={`/activities#event-${slug}`}>查看兼职记录 <span aria-hidden>↗</span></a>}
      </div>
    </article>
  );
}
