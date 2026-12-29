import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { getProjects } from "@/lib/content";
import { CONTACT_CTA, PROJECT_CATEGORIES, PROJECTS_NOTE, PUBLICATIONS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects delivered by Dr. Daliwa Joseph Bainamndi in AI governance, evaluation, data, and training, with peer-reviewed publications.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const categories = PROJECT_CATEGORIES.filter((c) => projects.some((p) => p.category === c.key));

  return (
    <>
      <PageHero title="Projects" intro={PROJECTS_NOTE} />

      <Section border={false}>
        {/* The filter works without JavaScript: globals.css hides the cards that do not match the checked option. */}
        <div className="project-list">
          <h2 className="sr-only">All projects</h2>
          <fieldset className="mb-10 flex flex-wrap gap-2.5">
            <legend className="sr-only">Show projects by type</legend>
            {[{ key: "all", title: "All projects" }, ...categories].map((c) => (
              <label key={c.key}
                className="cursor-pointer rounded-full border border-line px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:border-ink/40 has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-signal">
                <input type="radio" name="project-type" value={c.key} defaultChecked={c.key === "all"} className="sr-only" />
                {c.title}
              </label>
            ))}
          </fieldset>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </div>
      </Section>

      <Section id="publications" tone="paper" title="Publications" intro="Peer-reviewed papers with Dr. Bainamndi as first author." className="scroll-mt-20">
        <ul className="border-t border-line">
          {PUBLICATIONS.map((p) => (
            <li key={p.doi} className="grid gap-3 border-b border-line py-7 md:grid-cols-[1fr_auto] md:items-start md:gap-12">
              <div>
                <h3 className="max-w-3xl text-xl font-semibold leading-7 tracking-tight">{p.title}</h3>
                <p className="mt-2">{p.citation}</p>
              </div>
              <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener"
                className="font-medium text-signal underline-offset-4 hover:text-signal-dark hover:underline">
                Read the paper<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section border={false} title="Need similar work done?" intro="Tell us the question, the country, and the deadline. We will discuss the scope and cost with you by phone or email.">
        <Button href="/contact" arrow>{CONTACT_CTA}</Button>
      </Section>
    </>
  );
}
