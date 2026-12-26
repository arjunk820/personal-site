import { Writing } from "@/lib/writing";

export default function WritingRow({ title, kind, date, summary, url }: Writing) {
  const lead = kind === "Article";

  return (
    <article className="grid gap-x-10 gap-y-3 border-t border-line-soft py-8 md:grid-cols-[12rem_1fr]">
      <p className="label md:pt-1.5">
        <span className={lead ? "text-signal" : ""}>{kind}</span> · {date}
      </p>
      <div>
        <h3 className={`display text-balance text-fg ${lead ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-fg-faint decoration-1 underline-offset-[6px] transition-colors hover:text-signal hover:decoration-signal"
          >
            {title} <span aria-hidden>↗</span>
          </a>
        </h3>
        <p className="mt-3 max-w-[62ch] leading-relaxed text-fg-muted">{summary}</p>
      </div>
    </article>
  );
}
