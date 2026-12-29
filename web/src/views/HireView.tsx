import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { DownloadList } from "@/components/DownloadList";
import { FounderPortrait } from "@/components/FounderPortrait";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { COPY, type Lang } from "@/content/copy";
import { getAbout, getSiteSettings } from "@/lib/content";
import { personSchema } from "@/lib/seo";
import { GITHUB_URL, LINKEDIN_URL, PUBLICATIONS, mailto } from "@/lib/site";

export async function HireView({ lang }: { lang: Lang }) {
  const t = COPY[lang].hire;
  const [about, s] = await Promise.all([getAbout(), getSiteSettings()]);
  const interview = mailto(s.contactEmail, t.interviewSubject, t.interviewLines);
  const newTab = lang === "fr" ? " (nouvel onglet)" : " (opens in a new tab)";

  return (
    <>
      <JsonLd data={personSchema(about)} />
      <section className="on-dark relative isolate overflow-hidden bg-night text-mist">
        <div aria-hidden className="bg-hero-glow absolute inset-0 -z-20" />
        <Container className="grid items-center gap-12 pb-16 pt-14 sm:pb-24 sm:pt-20 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <h1 className="text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-[3.4rem]">{t.name}</h1>
            <p className="mt-4 max-w-2xl font-display text-xl font-medium leading-snug text-amber sm:text-2xl">{t.title}</p>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/90 sm:text-xl sm:leading-9">{t.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={interview} variant="accent" arrow>{t.actions.interview}</Button>
              <Button href="#downloads" variant="ghost">{t.actions.cv}</Button>
              <Button href={LINKEDIN_URL} variant="ghost">{t.actions.linkedin}</Button>
              <Button href={GITHUB_URL} variant="ghost">{t.actions.github}</Button>
            </div>
          </div>
          <FounderPortrait photo={about.founderPhoto} name={about.founderName} priority className="mx-auto w-full max-w-[320px] lg:mx-0 lg:max-w-none" />
        </Container>
      </section>

      <Section border={false} title={t.openTitle}>
        <dl className="grid gap-x-12 gap-y-10 md:grid-cols-3">
          {t.open.map((o) => (
            <div key={o.title} className="border-t-2 border-ink pt-5">
              <dt className="font-display text-2xl font-semibold tracking-tight text-ink">{o.title}</dt>
              <dd className="mt-2 text-lg leading-8">{o.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="paper" border={false} title={t.offerTitle}>
        <div className="grid gap-5 md:grid-cols-2">
          {t.offer.map((o) => (
            <article key={o.title} className="rounded-2xl border border-line bg-white p-7 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">{o.title}</h3>
              <p className="mt-3 text-lg leading-8">{o.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section border={false} title={t.toolsTitle} intro={t.toolsIntro}>
        <table className="block w-full text-left md:table">
          <thead className="hidden md:table-header-group">
            <tr className="border-b-2 border-ink">{t.toolsHead.map((h) => <th key={h} scope="col" className="pb-4 pr-8 font-display text-lg font-semibold text-ink">{h}</th>)}</tr>
          </thead>
          <tbody className="block md:table-row-group">
            {t.tools.map((r) => (
              <tr key={r.area} className="block border-b border-line py-5 md:table-row md:py-0">
                <th scope="row" className="block text-lg font-semibold text-ink md:table-cell md:w-[26%] md:py-5 md:pr-8">{r.area}</th>
                <td className="mt-1 block leading-7 md:mt-0 md:table-cell md:py-5 md:pr-8">{r.tools}</td>
                <td className="mt-1 block leading-7 md:mt-0 md:table-cell md:w-[32%] md:py-5">
                  {r.href?.startsWith("http")
                    ? <a href={r.href} target="_blank" rel="noopener" className="font-medium text-signal underline-offset-4 hover:underline">{r.proof}<span className="sr-only">{newTab}</span></a>
                    : <Link href={r.href!} className="font-medium text-signal underline-offset-4 hover:underline">{r.proof}</Link>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section tone="paper" border={false} title={t.samplesTitle} intro={t.samplesIntro}>
        <div className="grid gap-5 md:grid-cols-2">
          {t.samples.map((x) => (
            <article key={x.title} className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 transition-colors hover:border-ink/30 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight">{x.title}</h3>
              <p className="mt-3 leading-7">{x.text}</p>
              <a href={x.href} target="_blank" rel="noopener" className="mt-auto pt-6 font-medium text-signal after:absolute after:inset-0 after:rounded-2xl after:content-['']">
                {x.label}<span className="sr-only">: {x.title}{newTab}</span>
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section border={false} title={t.experienceTitle}>
        <ol className="border-t border-line">
          {t.experience.map((x) => (
            <li key={x.role + x.org} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-[200px_1fr]">
              <p className="leading-7 text-muted">{x.dates}</p>
              <div>
                <h3 className="text-xl font-semibold leading-7 tracking-tight">{x.role}</h3>
                <p className="mt-1 font-medium leading-7 text-ink">{x.org}</p>
                <p className="mt-2 max-w-[68ch] leading-7">{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10"><Button href={t.experienceLink.href} variant="secondary" arrow>{t.experienceLink.label}</Button></div>
      </Section>

      <Section tone="paper" border={false}>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {([[t.educationTitle, t.education], [t.honorsTitle, t.honors]] as const).map(([title, items]) => (
            <div key={title}>
              <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
              <ul className="mt-6 border-t border-line">{items.map((i) => <li key={i} className="border-b border-line py-4 text-lg leading-7">{i}</li>)}</ul>
            </div>
          ))}
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Publications</h2>
            <ul className="mt-6 border-t border-line">
              {PUBLICATIONS.map((p) => (
                <li key={p.doi} className="border-b border-line py-4 leading-7">
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener" lang="en" className="font-medium text-ink underline-offset-4 hover:text-signal hover:underline">{p.title}<span className="sr-only">{newTab}</span></a>
                  <p lang="en" className="mt-1 text-muted">{p.citation}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">{t.practicalTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {t.practical.map((p) => (
                <div key={p.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[150px_1fr]">
                  <dt className="font-medium leading-7 text-ink">{p.title}</dt><dd className="leading-7">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="downloads" border={false} title={t.downloadsTitle} intro={t.downloadsIntro} className="scroll-mt-16">
        <DownloadList items={t.downloads} />
      </Section>

      <section className="on-dark bg-night py-16 text-mist sm:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t.closeTitle}</h2>
            <p className="mt-4 max-w-xl text-lg leading-8">{t.closeText}</p>
          </div>
          <Button href={interview} variant="accent" arrow>{t.actions.interview}</Button>
        </Container>
      </section>
    </>
  );
}
