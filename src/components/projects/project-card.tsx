import type { Project } from "@/content";
import { Badge } from "@/components/ui/badge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="test-report">
      <div className="relative flex flex-wrap items-center justify-between gap-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-bright">
          企业项目
        </span>
        <span className="font-mono text-xs text-dim">{project.period}</span>
      </div>

      <h3 className="relative mt-4 font-display text-xl font-semibold">
        {project.name}
      </h3>
      <p className="relative mt-1 text-sm text-primary-bright">
        {project.role}
      </p>

      <p className="relative mt-4 text-sm leading-relaxed text-muted">
        {project.overview}
      </p>

      {project.metrics && (
        <dl className="project-metrics">
          {project.metrics.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <ul className="relative mt-4 space-y-3">
        {project.points.map((p) => (
          <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-muted">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-bright" />
            {p}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto flex flex-wrap gap-2 pt-5">
        {project.tags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
    </article>
  );
}
