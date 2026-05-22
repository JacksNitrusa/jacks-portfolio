import { experience } from "@/data/portfolio";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" title="Work Experience" subtitle="Professional Journey">
      <div className="space-y-6">
        {experience.map((job, index) => (
          <article key={`${job.company}-${job.period}`} className="card group">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="text-xl font-semibold text-white">
                    {job.companyUrl ? (
                      <a
                        href={job.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-accent"
                      >
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <span className="text-sm text-muted">{job.period}</span>
                </div>
                <p className="mt-1 font-medium text-zinc-300">{job.role}</p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>
              <span className="hidden text-4xl font-bold text-border/80 md:block">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-400">
              {job.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {job.tech.map((t) => (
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
