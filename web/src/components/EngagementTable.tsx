import { COPY, type Lang } from "@/content/copy";

/** The ways to work together, with their usual duration. Reads as a table on wide screens and as a list on phones. */
export function EngagementTable({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <>
      <table className="block w-full text-left md:table">
        <thead className="hidden md:table-header-group">
          <tr className="border-b-2 border-ink">
            {c.engagementsHead.map((h) => <th key={h} scope="col" className="pb-4 pr-8 font-display text-lg font-semibold text-ink last:pr-0">{h}</th>)}
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {c.engagements.map((e) => (
            <tr key={e.name} className="block border-b border-line py-5 md:table-row md:py-0">
              <th scope="row" className="block text-lg font-semibold text-ink md:table-cell md:w-[30%] md:py-5 md:pr-8 md:align-top">{e.name}</th>
              <td className="mt-1 block leading-7 md:mt-0 md:table-cell md:py-5 md:pr-8 md:align-top">{e.use}</td>
              <td className="mt-1 block font-medium leading-7 text-signal md:mt-0 md:table-cell md:w-[24%] md:py-5 md:align-top">{e.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 max-w-3xl text-[15px] leading-7 text-muted">{c.engagementsNote}</p>
    </>
  );
}
