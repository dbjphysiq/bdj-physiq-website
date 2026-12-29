import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { COPY, type Lang } from "@/content/copy";
import { getSiteSettings } from "@/lib/content";
import { mailto } from "@/lib/site";

export async function ContactView({ lang }: { lang: Lang }) {
  const t = COPY[lang].contact;
  const s = await getSiteSettings();
  // The form needs a database (DATABASE_URL). Until it is connected, each route opens an email instead.
  const form = Boolean(process.env.DATABASE_URL);
  const link = "font-medium text-signal underline-offset-4 hover:underline";

  return (
    <>
      <PageHero title={t.title} intro={t.intro} />
      <Container className="py-16 sm:py-20">
        <div className="grid gap-5 lg:grid-cols-3">
          {t.routes.map((r) => (
            <section key={r.id} id={r.id} className="flex scroll-mt-28 flex-col rounded-2xl border border-line p-7 target:border-ink sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight">{r.title}</h2>
              <p className="mt-3 text-lg leading-8">{r.text}</p>
              <div className="mt-auto pt-8"><Button href={mailto(s.contactEmail, r.subject, r.lines)}>{r.button}</Button></div>
            </section>
          ))}
        </div>

        {form && lang === "en" && (
          <section className="mt-20 max-w-3xl">
            <h2 className="mb-8 text-3xl font-semibold tracking-tight">Or write to us here</h2>
            <ContactForm fallbackEmail={s.contactEmail} topics={t.routes.map((r) => r.title)} />
          </section>
        )}

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.25fr_1fr]">
          <section>
            <h2 className="text-3xl font-semibold tracking-tight">{t.nextTitle}</h2>
            <ol className="mt-6 border-t border-line">
              {t.next.map((n, i) => (
                <li key={n.title} className="grid grid-cols-[36px_1fr] border-b border-line py-6">
                  <span aria-hidden className="font-display text-xl font-semibold text-signal">{i + 1}</span>
                  <div><h3 className="text-xl font-semibold tracking-tight">{n.title}</h3><p className="mt-1.5 leading-7">{n.text}</p></div>
                </li>
              ))}
            </ol>
          </section>
          <dl className="self-start rounded-2xl bg-paper p-7 sm:p-9">
            <dt className="font-display text-lg font-semibold text-ink">{t.direct.email}</dt>
            <dd className="mt-1"><a className={`${link} break-all`} href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></dd>
            {s.contactPhone && <>
              <dt className="mt-7 font-display text-lg font-semibold text-ink">{t.direct.phone}</dt>
              <dd className="mt-1"><a className={link} href={`tel:${s.contactPhone.replace(/\s/g, "")}`}>{s.contactPhone}</a></dd>
            </>}
            <dt className="mt-7 font-display text-lg font-semibold text-ink">{t.direct.base}</dt>
            <dd className="mt-1">{lang === "fr" ? "Cameroun" : s.location}</dd>
            <dt className="mt-7 font-display text-lg font-semibold text-ink">{t.direct.hours}</dt>
            <dd className="mt-1 leading-7">{t.direct.hoursText}</dd>
          </dl>
        </div>
      </Container>
    </>
  );
}
