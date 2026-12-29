import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";

/** A plain reading page: legal information, privacy and similar. */
export function TextPage({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} intro={intro} />
      <Container className="py-16 sm:py-20"><div className="prose-physiq max-w-[70ch]">{children}</div></Container>
    </>
  );
}
