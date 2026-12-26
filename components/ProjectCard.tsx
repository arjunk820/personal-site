import Image from "next/image";
import { Project } from "@/lib/projects";
import DraftBadge from "./DraftBadge";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, tagline, description, techStack, period, award, featured, images, links, draft } =
    project;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-ink-soft transition-colors duration-300 hover:border-signal/40 ${
        featured ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]" : ""
      }`}
    >
      {images && (
        <div
          className={`flex flex-col gap-px bg-line ${
            featured ? "lg:order-last lg:border-l lg:border-line" : "border-b border-line"
          }`}
        >
          {images.map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={
                featured
                  ? "(min-width: 1152px) 560px, (min-width: 1024px) 50vw, 100vw"
                  : "(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
              }
              className="w-full first:min-h-0 first:flex-1 first:object-cover"
            />
          ))}
        </div>
      )}

      {/* Amber wash that blooms in on hover. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-signal/[0.07] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className={`relative flex flex-1 flex-col p-6 sm:p-7 ${featured ? "md:p-9" : ""}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {award && (
            <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-signal/10 px-3 py-1 font-mono text-xs tracking-tight text-signal">
              <span aria-hidden>★</span> {award}
            </span>
          )}
          {period && <span className="label">{period}</span>}
          {draft && <DraftBadge />}
        </div>

        <h3 className={`display mt-5 text-fg ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
          {title}
        </h3>
        <p className="mt-1.5 font-mono text-sm text-signal/90">{tagline}</p>

        <p
          className={`mt-4 max-w-[62ch] leading-relaxed text-fg-muted ${
            featured ? "text-[17px]" : ""
          }`}
        >
          {description}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-line-soft bg-ink-raised px-2.5 py-1 font-mono text-xs text-fg-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        {links && (
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-1 pt-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1.5 font-mono text-sm text-fg underline decoration-fg-faint underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
              >
                {l.label}
                <span className="sr-only"> for {title}</span>
                <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
