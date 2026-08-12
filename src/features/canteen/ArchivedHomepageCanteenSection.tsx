import { ButtonLink, EditorialImage, SectionIntro } from "@/components/ui";

export function ArchivedHomepageCanteenSection({
  sectionClassName,
  mediaClassName,
}: {
  sectionClassName: string;
  mediaClassName: string;
}) {
  return (
    <section className={sectionClassName} data-home-reveal="canteen" data-home-direction="right">
      <div className="container grid-2">
        <div data-home-reveal-copy>
          <SectionIntro
            eyebrow="ALADIN’S CANTEEN"
            title="Casual by nature. Serious about flavour."
            copy="The more relaxed side of the Aladin’s experience: easy to step into, comfortable to stay in and built around the kind of food people genuinely want to eat."
          />
          <div className="actions">
            <ButtonLink href="/canteen" light>Discover the concept</ButtonLink>
            <ButtonLink href="/menu" outline light>Explore ALADIN’S Menu</ButtonLink>
          </div>
        </div>
        <div className={mediaClassName} data-home-reveal-media>
          <EditorialImage src="/assets/canteen-interior.png" alt="Contemporary interior concept for ALADIN’S CANTEEN" />
        </div>
      </div>
    </section>
  );
}
