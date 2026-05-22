import { projects } from "@/data/portfolio";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" title="Side Projects" subtitle="Building outside the office">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.name} className="card flex flex-col">
            <p className="text-sm text-muted">{project.period}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{project.name}</h3>
            <p className="mt-1 text-sm font-medium text-accent">{project.role}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
