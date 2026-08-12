import type { Metadata } from "next";
import { EditorialReveal } from "@/components/editorial-reveal";
import { ButtonLink, CTA, EditorialImage, Hero, SectionIntro } from "@/components/ui";
import styles from "./canteen.module.css";

export const archivedCanteenMetadata: Metadata = {
  title: "ALADIN’S CANTEEN | Concept Preview",
  description: "Discover ALADIN’S CANTEEN, a potential service format built around Karachi-rooted Pakistani food and everyday hospitality.",
};

const pillars = [
  ["Come as you are", "A setting designed for quick visits, long conversations and everything between them."],
  ["Eat properly", "Food with substance, not filler: familiar Karachi flavours prepared with care and served with clarity."],
  ["Stay a little longer", "Chai, dessert and conversation should never feel rushed."],
  ["Built for everyday", "Comfortable enough for regular visits, distinctive enough to remember."],
];

export function ArchivedCanteenPage() {
  return (
    <div className={styles.page}>
      <Hero
        eyebrow="ALADIN’S CANTEEN · Concept preview"
        title={<>Casual by nature.<br />Serious about flavour.</>}
        copy="A potential Aladin’s service format shaped around Karachi favourites, flexible hospitality and the kind of food that makes an ordinary day feel better fed."
        desktop="/assets/canteen-exterior.png"
        mobile="/assets/canteen-mobile.png"
        alt="ALADIN’S CANTEEN exterior concept"
        primary={["Discover the Concept", "#concept"]}
        secondary={["Explore ALADIN’S Menu", "/menu"]}
        small
      />

      <section id="concept" className={`${styles.section} ${styles.paper}`}>
        <div className={`container grid-2 ${styles.conceptGrid}`}>
          <EditorialReveal className={styles.copy} direction="left">
            <SectionIntro eyebrow="The Canteen idea" title="The everyday side of Aladin’s" />
            <p>ALADIN’S CANTEEN is a proposed brand extension: a lighter, more flexible expression of the food and hospitality at the heart of Aladin’s.</p>
            <p>The cooking keeps its depth. The spices still arrive properly. The welcome remains generous, with the pace and flexibility of a contemporary London hospitality concept.</p>
          </EditorialReveal>
          <EditorialReveal className={styles.media} direction="right">
            <EditorialImage src="/assets/canteen-interior.png" alt="Warm contemporary interior concept for ALADIN’S CANTEEN" />
          </EditorialReveal>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <EditorialReveal>
            <SectionIntro eyebrow="The experience" title="Good food, set to an easier rhythm" />
          </EditorialReveal>
          <div className={styles.pillars}>
            {pillars.map(([title, copy], index) => (
              <EditorialReveal direction={index % 2 === 0 ? "left" : "right"} key={title}>
                <article className={styles.pillar}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.darkSection}`}>
        <div className="container grid-2">
          <EditorialReveal className={styles.media} direction="left">
            <EditorialImage src="/assets/canteen-exterior.png" alt="ALADIN’S CANTEEN concept environment" />
          </EditorialReveal>
          <EditorialReveal className={styles.copy} direction="right">
            <SectionIntro
              eyebrow="What’s on the table"
              title="Familiar flavours, a fresher rhythm"
              copy="The concept draws from Aladin’s food traditions through formats suited to everyday dining: signatures, grills, rice dishes, breakfast plates, Karachi street-food cues, chai and desserts."
            />
            <div className="actions"><ButtonLink href="/menu" light>Explore ALADIN’S Menu</ButtonLink></div>
          </EditorialReveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.paper}`}>
        <div className={`container ${styles.conceptStatus}`}>
          <SectionIntro
            eyebrow="A potential format"
            title="A concept with room to adapt"
            copy="ALADIN’S CANTEEN is presented as a potential brand extension and service format. Locations, trading details and guest services will be shared only when formally confirmed."
          />
          <div className="actions"><ButtonLink href="/contact">Contact the Team</ButtonLink></div>
        </div>
      </section>

      <CTA
        title="Make an ordinary meal taste less ordinary."
        copy="Discover the Canteen concept and the dishes at the heart of ALADIN’S."
        actions={[["Contact the Team", "/contact"], ["Explore ALADIN’S Menu", "/menu"]]}
      />
    </div>
  );
}
