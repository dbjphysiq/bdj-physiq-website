import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { DarkBreadcrumb, PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { getProject, getProjects } from "@/lib/content";
import { CONTACT_CTA, categoryTitle } from "@/lib/site";
import { urlFor } from "@/sanity/image";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: `/our-work/${p.slug}` } };
}

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section>
    <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
    <div className="mt-5 max-w-[68ch] text-lg leading-8">{children}</div>
  </section>
);
const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-3 pl-5 marker:text-signal">{items.map((x) => <li key={x} className="pl-1">{x}</li>)}</ul>
);

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) notFound();

  // Same type of work first, then the rest, so there is always something to read next.
  const others = (await getProjects()).filter((x) => x.slug !== p.slug);
  const related = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 3);

  const facts = [
    ["Client", p.client],
    ["Country", p.country],
    ["Dates", p.period],
    ["Dr. Bainamndi's role", p.role],
    ["Type of work", categoryTitle(p.category)],
    ...(p.technologies?.length ? [["Tools and methods", p.technologies.join(", ")]] : []),
  ];

  return (
    <>
      <PageHero title={p.title} intro={p.summary}
        breadcrumb={<DarkBreadcrumb items={[{ label: "Our Work", href: "/our-work" }, { label: categoryTitle(p.category) }]} />} />

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div className="space-y-12">
          {p.image?.asset && (
            <Image src={urlFor(p.image).width(1400).height(788).fit("crop").url()} alt={p.image.alt ?? ""} width={1400} height={788}
              sizes="(min-width: 1024px) 720px, 95vw" className="h-auto w-full rounded-2xl" />
          )}
          {p.problem && <Block title="The problem"><p>{p.problem}</p></Block>}
          <Block title="The work"><p>{p.overview}</p></Block>
          {!!p.scope?.length && <Block title="What Dr. Bainamndi did"><Bullets items={p.scope} /></Block>}
          {!!p.deliverables?.length && <Block title="Deliverables"><Bullets items={p.deliverables} /></Block>}
          {p.outcome && <Block title="Result"><p>{p.outcome}</p></Block>}
          {p.limits && <Block title="Limits"><p>{p.limits}</p></Block>}
          {!!p.links?.length && (
            <Block title="See it for yourself">
              <ul className="space-y-2">
                {p.links.map((l) => (
                  <li key={l.url}><a href={l.url} target="_blank" rel="noopener" className="font-medium text-signal underline underline-offset-4 hover:text-signal-dark">{l.label}<span className="sr-only"> (opens in a new tab)</span></a></li>
                ))}
              </ul>
            </Block>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-line p-7">
            <h2 className="text-xl font-semibold tracking-tight">Project details</h2>
            <dl className="mt-4">
              {facts.map(([label, value]) => (
                <div key={label} className="border-t border-line py-3.5 last:pb-0">
                  <dt className="text-[15px] text-muted">{label}</dt>
                  <dd className="mt-0.5 leading-7 text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-6"><Button href="/contact" arrow>{CONTACT_CTA}</Button></div>
        </aside>
      </Container>

      <Section tone="paper" title="More of our work">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => <ProjectCard key={x.slug} project={x} />)}
        </div>
      </Section>
    </>
  );
}
