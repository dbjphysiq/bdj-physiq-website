import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { DarkBreadcrumb, PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { CAPABILITIES } from "@/content/capabilities";
import { COPY } from "@/content/copy";
import { getProjects, getServices, getSiteSettings } from "@/lib/content";
import { mailto, serviceHref } from "@/lib/site";

/**
 * The expertise pages (/data-analysis, /machine-learning and so on). Any other
 * address that matches no page also lands here and gets the English 404 page.
 */
type Props = { params: Promise<{ slug: string[] }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return slug.length === 1 ? CAPABILITIES.find((c) => c.slug === slug[0]) : undefined;
};

export const generateStaticParams = () => CAPABILITIES.map((c) => ({ slug: [c.slug] }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await find(params);
  return c ? { title: c.metaTitle, description: c.description, alternates: { canonical: `/${c.slug}` } } : {};
}

export default async function CapabilityPage({ params }: Props) {
  const c = await find(params);
  if (!c) notFound();
  const [projects, services, s] = await Promise.all([getProjects(), getServices(), getSiteSettings()]);
  const work = c.projects.flatMap((x) => projects.find((p) => p.slug === x) ?? []);
  const related = c.services.flatMap((x) => services.find((y) => y.slug === x) ?? []);
  const ask = mailto(s.contactEmail, c.subject, ["Organization", "What you need", "Data or systems involved", "Deadline"]);

  return (
    <>
      <PageHero title={c.title} intro={c.intro}
        breadcrumb={<DarkBreadcrumb items={[{ label: "Services", href: "/services" }, { label: COPY.en.families[c.family].title, href: `/services#${c.family}` }, { label: c.title }]} />}>
        <Button href={ask} variant="accent" arrow>{c.cta}</Button>
      </PageHero>

      <Container className="grid gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <section>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">When to call us</h2>
          <ul className="mt-7 border-t border-line">{c.situations.map((x) => <li key={x} className="border-b border-line py-4 text-lg leading-8">{x}</li>)}</ul>
        </section>
        <section>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Who it is for</h2>
          <p className="mt-7 text-lg leading-8">{c.forWhom}</p>
          <h3 className="mt-10 text-xl font-semibold tracking-tight">Tools and methods</h3>
          <p className="mt-3 text-lg leading-8">{c.tools.join(", ")}.</p>
        </section>
      </Container>

      <Section tone="paper" border={false} title="What you receive">
        <dl className="grid gap-x-16 gap-y-9 md:grid-cols-2">
          {c.deliver.map((d) => (
            <div key={d.title} className="border-t-2 border-ink pt-5">
              <dt className="font-display text-xl font-semibold tracking-tight text-ink">{d.title}</dt>
              <dd className="mt-2 text-lg leading-8">{d.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section border={false} title="Related experience" intro="Work our founder carried out personally or through the organizations named.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{work.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
      </Section>

      {related.length > 0 && (
        <Section tone="paper" border={false} title="Related services">
          <ul className="border-t border-line">
            {related.map((r) => (
              <li key={r.slug} className="border-b border-line py-5">
                <Link href={serviceHref(r.slug)} className="text-lg font-medium text-signal underline-offset-4 hover:underline">{r.title}</Link>
                <p className="mt-1.5 max-w-3xl leading-7">{r.tagline}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <section className="on-dark bg-night text-mist">
        <Container className="flex flex-col items-start justify-between gap-8 py-16 sm:py-20 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Tell us what you need</h2>
            <p className="mt-4 max-w-xl text-lg leading-8">We reply in English or French. If you want this skill inside your own team, you can also hire Dr. Bainamndi.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={ask} variant="accent" arrow>{c.cta}</Button>
            <Button href="/hire-daliwa" variant="ghost">Hire Dr. Daliwa Joseph</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
