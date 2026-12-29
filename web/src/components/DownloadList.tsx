/** A list of PDF files. Each row is one link. */
export function DownloadList({ items }: { items: { title: string; text: string; href: string }[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((d) => (
        <li key={d.href}>
          <a href={d.href} download className="flex h-full items-center justify-between gap-6 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink/40">
            <span>
              <span className="block font-display text-lg font-semibold tracking-tight text-ink">{d.title}</span>
              <span className="mt-1 block leading-6">{d.text}</span>
            </span>
            <span className="shrink-0 font-medium text-signal">PDF</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
