import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { getProjects } from "@/lib/content";
import { bothLanguages } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Réalisations",
  description: "Projets menés par Dr Daliwa Joseph Bainamndi en données, en IA, en évaluation et en formation.",
  alternates: bothLanguages("/our-work", "/fr/realisations", "fr"),
};

export default async function Page() {
  const projects = await getProjects();
  return (
    <>
      <PageHero title="Réalisations"
        intro="Voici le parcours professionnel de notre fondateur, Dr Daliwa Joseph Bainamndi, qui a mené ces travaux à titre personnel ou au sein des organisations citées. Il ne s'agit pas de contrats de DBJ PhysIQ Technologies, société enregistrée en octobre 2026." />
      <Section border={false} title="Projets" intro="Les fiches détaillées sont en anglais.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => <ProjectCard key={p.slug} project={p} lang="fr" />)}
        </div>
      </Section>
      <Section tone="paper" border={false} title="Un besoin similaire ?" intro="Dites-nous la question, le pays et l'échéance.">
        <Button href="/fr/contact#projet" arrow>Parler d&apos;un projet</Button>
      </Section>
    </>
  );
}
