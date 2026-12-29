import type { Activity } from "@/content";
import { ActivityPhotos } from "./activity-photos";

export function ActivityCard({ activity, preview }: { activity: Activity; preview: boolean }) {
  const { slug, period, role, name, summary, points, photos } = activity;
  return (
    <article className="field-leaf" data-entry={slug} id={preview ? undefined : "event-" + slug}
      data-year={(activity.sortDate ?? period).match(/^\d{4}/)?.[0] ?? ""} data-category={activity.category}>
      <ActivityPhotos name={name} photos={photos} />
      <div className="field-notes">
        <div className="field-date"><time>{period}</time><span>{preview ? role : activity.category + " · " + role}</span></div>
        <h3>{name}</h3>
        {!preview && points.length ? (
          <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
        ) : <p>{summary}</p>}
        {preview && <a href={`/activities#event-${slug}`}>查看督导记录 <span aria-hidden>↗</span></a>}
      </div>
    </article>
  );
}
