import type { TestingProject } from "@/content";

export function ProjectCard({ project, number }: { project: TestingProject; number: number }) {
  return (
    <article id={project.slug} className="test-case" aria-labelledby={project.slug + "-title"}>
      <div className="case-summary">
        <p className="test-date">
          <b>{String(number).padStart(2, "0")}</b>{project.role}
          <span>{project.period}</span>
        </p>
        <h2 id={project.slug + "-title"}>{project.name}</h2>
        <p>{project.overview}</p>
        <dl className="test-metrics">
          {project.metrics?.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="test-tools" aria-label="方法与工具">
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
      <div className="test-process">
        <h3>{project.question}</h3>
        <dl>
          {project.checks.map(({ label, detail }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
