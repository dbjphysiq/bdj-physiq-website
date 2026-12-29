import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EngagementTable } from "@/components/EngagementTable";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { COPY, type Lang } from "@/content/copy";
import { getServices } from "@/lib/content";
import { FAMILY_KEYS, HOW_WE_WORK, familyOf, serviceHref } from "@/lib/site";

const TEXT = {
  en: {
    title: "Services",
    intro: "Data, automation, and AI work for companies, public institutions, and development organizations. Take one service or combine several.",
    nav: "Service areas", detail: "Services in detail", how: "How we work",
  },
  fr: {
    title: "Services",
    intro: "Données, automatisation et IA pour les entreprises, les institutions publiques et les organisations de développement. Choisissez un service ou combinez-en plusieurs.",
    nav: "Domaines", detail: "", how: "",
  },
};

export async function ServicesView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const t = TEXT[lang];
  // Detailed service pages are written in English, so the French page does not list them.
  const services = lang === "en" ? await getServices() : [];
  const link = "font-medium text-signal underline-offset-4 hover:underline";

  return (
    <>
      <PageHero title={t.title} intro={t.intro}>
        <Button href={c.home.primary.href} variant="accent" arrow>{c.home.primary.label}</Button>
      </PageHero>

      <nav aria-label={t.nav} className="sticky top-[69px] z-30 border-b border-line bg-white">
        <Container className="flex gap-2 overflow-x-auto py-3 text-[14px]">
          {FAMILY_KEYS.map((k) => (
            <Link key={k} href={`#${k}`} className="shrink-0 rounded-full border border-line px-3.5 py-1.5 text-slate transition-colors hover:border-ink/30 hover:text-ink">{c.families[k].title}</Link>
          ))}
        </Container>
      </nav>

      {FAMILY_KEYS.map((k, i) => {
        const f = c.families[k];
        const details = services.filter((s) => familyOf(s) === k);
        return (
          <Section key={k} id={k} tone={i % 2 ? "paper" : "white"} border={false} title={f.title} intro={f.intro} className="scroll-mt-28">
            <div className={`grid gap-12 ${details.length ? "lg:grid-cols-[1fr_1.5fr] lg:gap-16" : ""}`}>
              <div>
                <ul className="list-disc space-y-3 pl-5 text-lg leading-8 marker:text-signal">{f.items.map((x) => <li key={x}>{x}</li>)}</ul>
                {f.links.length > 0 && (
                  <div className="mt-9 flex flex-wrap gap-3">{f.links.map((l) => <Button key={l.href} href={l.href} variant="secondary" arrow>{l.label}</Button>)}</div>
                )}
              </div>
              {details.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{t.detail}</h3>
                  <ul className="mt-4 border-t border-line">
                    {details.map((s) => (
                      <li key={s.slug} className="border-b border-line py-5">
                        <Link href={serviceHref(s.slug)} className={`${link} text-lg`}>{s.title}</Link>
                        <p className="mt-1.5 leading-7">{s.tagline}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Section>
        );
      })}

      <Section id="supporting" border={false} title={c.supporting.title} intro={c.supporting.intro}>
        <dl className="grid gap-x-16 gap-y-8 md:grid-cols-2">
          {c.supporting.items.map((x) => (
            <div key={x.title} className="border-t border-line pt-5">
              <dt className="font-display text-xl font-semibold tracking-tight text-ink">{x.title}</dt>
              <dd className="mt-1.5 text-lg leading-8">{x.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="engagements" tone="paper" border={false} title={c.home.engageTitle} intro={c.home.engageIntro}><EngagementTable lang={lang} /></Section>

      {lang === "en" && (
        <Section id="how-we-work" border={false} title={t.how} className="scroll-mt-28">
          <ul className="max-w-4xl border-t border-line">
            {HOW_WE_WORK.map((x) => <li key={x} className="border-b border-line py-5 text-lg leading-8">{x}</li>)}
          </ul>
          <div className="mt-12"><Button href={c.home.primary.href} arrow>{c.home.primary.label}</Button></div>
        </Section>
      )}
    </>
  );
}
