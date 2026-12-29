import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero title="Page introuvable" intro="L'adresse a peut-être changé, ou la page n'existe pas.">
      <Button href="/fr" variant="accent" arrow>Retour à l&apos;accueil</Button>
    </PageHero>
  );
}
