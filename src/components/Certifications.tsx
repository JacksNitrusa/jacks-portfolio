import { certifications } from "@/data/portfolio";
import { Section } from "./Section";

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications" subtitle="Continuous Learning">
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className="card flex items-start justify-between gap-4"
          >
            <p className="text-sm font-medium leading-snug text-zinc-200">
              {cert.name}
            </p>
            <span className="shrink-0 text-sm text-muted">{cert.year}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
