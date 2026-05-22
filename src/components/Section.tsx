import { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
