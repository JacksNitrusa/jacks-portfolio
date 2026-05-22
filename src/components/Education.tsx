import { education } from "@/data/portfolio";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" title="Education" subtitle="Academic Foundation">
      <div className="space-y-4">
        {education.map((item) => (
          <article key={item.school} className="card">
            <p className="text-sm text-muted">{item.period}</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{item.school}</h3>
            <p className="mt-1 font-medium text-zinc-300">{item.degree}</p>
            <p className="mt-1 text-sm text-muted">{item.location}</p>
            {item.note ? (
              <p className="mt-2 text-sm text-accent">{item.note}</p>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
