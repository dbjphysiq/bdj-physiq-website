import { Section } from "@/components/Section";
import { PUBLICATIONS } from "@/lib/site";

/** Peer-reviewed papers with links to the publishers. */
export function Publications() {
  return (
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
  );
}
