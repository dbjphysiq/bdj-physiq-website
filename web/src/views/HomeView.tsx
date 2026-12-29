import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EngagementTable } from "@/components/EngagementTable";
import { FounderPortrait } from "@/components/FounderPortrait";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { UncertaintyChart } from "@/components/UncertaintyChart";
import { WaveField } from "@/components/WaveField";
import { COPY, type Lang } from "@/content/copy";
import { getAbout, getProjects, getSiteSettings } from "@/lib/content";
import { organizationSchema } from "@/lib/seo";
import { FAMILY_KEYS, PAPER } from "@/lib/site";

export async function HomeView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const t = c.home;
  const [s, about, projects] = await Promise.all([getSiteSettings(), getAbout(), getProjects()]);
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <JsonLd data={organizationSchema(s)} />

      {/* ───────────── Opening ───────────── */}
      <section className="on-dark relative isolate overflow-hidden bg-night text-mist">
        <div aria-hidden className="bg-hero-glow absolute inset-0 -z-20" />
        <div aria-hidden className="bg-grid-night absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]" />
        <WaveField spacing={15} intensity={0.9} className="mask-field-hero absolute inset-0 -z-10 h-full w-full" />
        <Container className="grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.45fr_1fr] lg:gap-16 lg:pb-24 lg:pt-24">
          {/* No entrance animation here: this block holds the LCP element (the headline). */}
          <div>
            <h1 className="max-w-3xl text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-[3.4rem] lg:text-[3.6rem]">{t.title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white sm:text-xl sm:leading-9">{t.intro}</p>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-mist">{t.about}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={t.primary.href} variant="accent" arrow>{t.primary.label}</Button>
              <Button href={t.secondary.href} variant="ghost">{t.secondary.label}</Button>
            </div>
          </div>
          <figure className="m-0 mx-auto w-full max-w-[340px] lg:mx-0 lg:max-w-none">
            <FounderPortrait photo={about.founderPhoto} name={about.founderName} priority />
            <figcaption className="mt-5">
              <span className="block font-display text-xl font-semibold text-white">{lang === "fr" ? "Dr Daliwa Joseph Bainamndi" : about.founderName}</span>
              <span className="mt-1 block leading-7">{t.photoRole}</span>
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* ───────────── The founder ───────────── */}
      <Section border={false}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-[2.25rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl">{t.founderTitle}</h2>
            {t.founderText.map((p) => <p key={p} className="mt-6 max-w-[58ch] text-lg leading-8">{p}</p>)}
            <div className="mt-9"><Button href={t.founderLink.href} variant="secondary" arrow>{t.founderLink.label}</Button></div>
          </div>
          <div className="space-y-10">
            {([[t.qualificationsTitle, t.qualifications], [t.achievementsTitle, t.achievements]] as const).map(([title, items]) => (
              <div key={title}>
                <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                <ul className="mt-4 border-t border-line">
                  {items.map((i) => <li key={i} className="border-b border-line py-3.5 leading-7">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ───────────── Services ───────────── */}
      <Section tone="paper" border={false} title={t.servicesTitle} intro={t.servicesIntro}>
        <div className="grid gap-5 md:grid-cols-2">
          {FAMILY_KEYS.map((k) => (
            <article key={k} className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 transition-colors hover:border-ink/30 sm:p-9">
              <h3 className="text-2xl font-semibold tracking-tight">
                <Link href={`${t.servicesLink.href}#${k}`} className="after:absolute after:inset-0 after:rounded-2xl after:content-['']">{c.families[k].title}</Link>
              </h3>
              <p className="mt-3 text-lg leading-8">{c.families[k].intro}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 marker:text-signal">
                {c.families[k].items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-12"><Button href={t.servicesLink.href} variant="secondary" arrow>{t.servicesLink.label}</Button></div>
      </Section>

      {/* ───────────── Selected work ───────────── */}
      <Section border={false} title={t.workTitle} intro={t.workIntro}>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p) => <ProjectCard key={p.slug} project={p} lang={lang} />)}
        </div>
        <div className="mt-12"><Button href={t.workLink.href} variant="secondary" arrow>{t.workLink.label}</Button></div>
      </Section>

      {/* ───────────── Ways to work together ───────────── */}
      <Section tone="paper" border={false} title={t.engageTitle} intro={t.engageIntro}><EngagementTable lang={lang} /></Section>

      {/* ───────────── Specialist offering ───────────── */}
      <section className="on-dark relative isolate overflow-hidden bg-night py-20 text-mist sm:py-28">
        <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_60%_70%_at_85%_50%,rgb(42_120_214/0.2),transparent_70%)]" />
        <Container className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="max-w-xl text-[2.25rem] font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">{t.specialistTitle}</h2>
            {t.specialistText.map((p) => <p key={p} className="mt-6 max-w-xl text-lg leading-8">{p}</p>)}
            <p className="mt-6 max-w-xl leading-7">
              <a href={`https://doi.org/${PAPER.doi}`} target="_blank" rel="noopener" className="font-medium text-sky underline underline-offset-4 hover:text-white">
                {PAPER.citation}<span className="sr-only"> (new tab)</span>
              </a>
            </p>
            <div className="mt-9"><Button href={t.specialistLink.href} variant="ghost" arrow>{t.specialistLink.label}</Button></div>
          </div>
          <figure className="m-0">
            <div className="rounded-2xl border border-white/10 bg-night-2 p-5 sm:p-7">
              <p className="mb-5 font-medium text-white">{t.chartLabel}</p>
              <UncertaintyChart lang={lang} />
            </div>
            <figcaption className="mt-5 max-w-md text-[15px] leading-6 text-mist/80">{t.chartNote}</figcaption>
          </figure>
        </Container>
      </section>

      {/* ───────────── Remote delivery ───────────── */}
      <Section border={false} title={t.workingTitle}>
        <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {t.working.map((w) => (
            <div key={w.title} className="border-t-2 border-ink pt-5">
              <dt className="font-display text-xl font-semibold tracking-tight text-ink">{w.title}</dt>
              <dd className="mt-2 max-w-[56ch] text-lg leading-8">{w.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ───────────── Two ways forward ───────────── */}
      <section className="on-dark bg-night text-mist">
        <Container className="grid md:grid-cols-2">
          {t.closing.map((x, i) => (
            <div key={x.title} className={`py-14 sm:py-20 ${i ? "border-t border-white/15 md:border-l md:border-t-0 md:pl-14" : "md:pr-14"}`}>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{x.title}</h2>
              <p className="mt-4 max-w-md text-lg leading-8">{x.text}</p>
              <div className="mt-8"><Button href={x.link.href} variant={i ? "ghost" : "accent"} arrow>{x.link.label}</Button></div>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
