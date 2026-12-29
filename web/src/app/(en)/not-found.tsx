import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero title="Page not found"
      intro="The address may have changed, or the page does not exist.">
      <div className="flex flex-wrap gap-3">
        <Button href="/" variant="accent" arrow>Back to the homepage</Button>
        <Button href="/services" variant="ghost">See our services</Button>
      </div>
    </PageHero>
  );
}
