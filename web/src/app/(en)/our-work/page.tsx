import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { Publications } from "@/components/Publications";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { getProjects } from "@/lib/content";
import { bothLanguages } from "@/lib/seo";
import { CONTACT_CTA, PROJECT_CATEGORIES, PROJECTS_NOTE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Projects by Dr. Daliwa Joseph Bainamndi in data engineering, AI, governance, evaluation, and training, with public code and peer-reviewed papers.",
  alternates: bothLanguages("/our-work", "/fr/realisations", "en"),
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const categories = PROJECT_CATEGORIES.filter((c) => projects.some((p) => p.category === c.key));

  return (
    <>
      <PageHero title="Our work" intro={PROJECTS_NOTE} />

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

      <Publications />

      <Section border={false} title="Do you need similar work?" intro="Tell us the question, the country, and the deadline. We discuss the scope and cost with you by phone or email.">
        <Button href="/contact" arrow>{CONTACT_CTA}</Button>
      </Section>
    </>
  );
}
