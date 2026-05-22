import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative px-6 pb-20 pt-32 md:pt-40">
      <div className="mx-auto max-w-5xl">
        <div
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available for new opportunities
        </div>

        <h1
          className="text-4xl font-bold tracking-tight text-white opacity-0 animate-slide-up md:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}
        >
          {profile.name}
        </h1>

        <p
          className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-muted opacity-0 animate-slide-up md:text-xl"
          style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
        >
          <span>{profile.location}</span>
          <span className="hidden text-border sm:inline">·</span>
          <span className="text-zinc-300">{profile.title}</span>
        </p>

        <p
          className="mt-8 max-w-3xl text-base leading-relaxed text-zinc-400 opacity-0 animate-slide-up md:text-lg"
          style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
        >
          {profile.summary}
        </p>

        <p
          className="mt-6 text-sm text-zinc-500 opacity-0 animate-slide-up"
          style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}
        >
          <span className="text-accent">→</span> {profile.currentHighlight}
        </p>

        <div
          className="mt-10 flex flex-wrap gap-4 opacity-0 animate-slide-up"
          style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
          >
            LinkedIn
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
          >
            View Resume
          </a>
          <span className="flex items-center text-sm text-muted">
            {profile.availability}
          </span>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2 opacity-0 animate-slide-up"
          style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
        >
          {profile.languages.map((lang) => (
            <span key={lang} className="tag">
              {lang}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
