import { expertise } from "@/data/portfolio";
import { Section } from "./Section";

export function Expertise() {
  return (
    <Section id="expertise" title="Technical Expertise" subtitle="My Toolbox">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((group) => (
          <div key={group.category} className="card">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              {group.category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
