import Link from "next/link";
import type { Project } from "@/lib/content";
import { categoryTitle } from "@/lib/site";

/** One project in a list: category, title, client and dates, and a one-line summary. */
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article
      data-category={p.category}
      className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_24px_48px_-28px_rgb(11_37_69/0.35)]"
    >
      <p className="self-start rounded-full bg-paper px-3 py-1 text-[14px] font-medium text-ink">{categoryTitle(p.category)}</p>
      <h3 className="mt-5 text-xl font-semibold leading-7 tracking-tight">
        {/* The whole card is clickable through this link's ::after overlay. */}
        <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-2xl after:content-['']">
          {p.title}
        </Link>
      </h3>
      <p className="mt-3 leading-7">{p.summary}</p>
      <div className="mt-auto pt-6 text-[15px] leading-6">
        <p className="border-t border-line pt-4 font-medium text-ink">{p.client}</p>
        <p className="text-muted">{p.period}</p>
      </div>
    </article>
  );
}
