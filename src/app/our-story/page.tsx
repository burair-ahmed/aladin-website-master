import type { Metadata } from "next";
import { EditorialReveal } from "@/components/editorial-reveal";
import { ButtonLink, CTA, EditorialImage, Hero, SectionIntro } from "@/components/ui";
import styles from "./story.module.css";

export const metadata: Metadata = {
  title: "Our Story | Aladin’s Pakistani Restaurant",
  description: "Discover the story behind Aladin’s, shaped by Karachi’s food culture, generous hospitality and a modern approach to presentation.",
};

const pillars = [
  ["Depth, not noise", "We build flavour in layers: spice, heat, smoke, time and balance. Nothing should taste loud simply for the sake of it."],
  ["Generosity with control", "Pakistani food should feel abundant. Modern presentation should bring order and elegance without shrinking its spirit."],
  ["Recognisable, never lazy", "A familiar dish deserves the same attention as a new one. Comfort is not an excuse for carelessness."],
  ["Made to be shared", "The table matters as much as the plate. Our food is designed for passing, tasting, talking and staying a little longer."],
];

export default function StoryPage() {
  return (
    <div className={styles.page}>
      <Hero
        eyebrow="Our story"
        title="Karachi taught us how to feed people"
        copy="Aladin’s grew from a city where food is rarely served without conversation, where one more plate is always possible, and where flavour is expected to arrive with generosity."
        desktop="/assets/story-hero.png"
        alt="Authentic Karachi heritage architecture featured in the Aladin’s story"
        primary={["Explore the menu", "/menu"]}
        secondary={["Contact the team", "/contact"]}
        small
      />

      <section className={`${styles.storySection} paper`}>
        <div className={`container grid-2 ${styles.heritageGrid}`}>
          <EditorialReveal className={styles.copyColumn} direction="left">
            <SectionIntro eyebrow="Where it began" title="A food story with Karachi in its bones" />
            <p>Aladin’s was built around the kind of food that does more than fill a table. It gathers people around it.</p>
            <p>The recipes draw from slow pots, hot grills, fragrant rice dishes and boldly seasoned favourites. The wider inheritance is the instinct to serve generously, welcome without fuss and make a meal feel complete only when it is shared.</p>
          </EditorialReveal>
          <EditorialReveal className={styles.storyImage} direction="right">
            <EditorialImage src="/assets/nihari.png" alt="Modern presentation of Lamb Shank Nihari at Aladin’s" />
          </EditorialReveal>
        </div>
      </section>

      <section className={`${styles.storySection} ${styles.heritageBand}`}>
        <div className={`container ${styles.heritageBandGrid}`}>
          <EditorialReveal direction="left">
            <SectionIntro eyebrow="Since 2004" title="Karachi character, carried forward" />
          </EditorialReveal>
          <EditorialReveal className={styles.heritageCopy} direction="right">
            <p className="lede">Since 2004, Aladin’s has carried forward a simple idea: honour the recipes people know, serve them with sincerity and keep the experience moving with the times.</p>
            <p>The result is food rooted in memory but presented with clarity—warm, generous and confident without losing the character that made it worth sharing in the first place.</p>
          </EditorialReveal>
        </div>
      </section>

      <section className={styles.storySection}>
        <div className="container">
          <EditorialReveal>
            <SectionIntro eyebrow="How we cook" title="The flavour comes first. Everything else must earn its place." />
          </EditorialReveal>
          <div className={styles.pillars}>
            {pillars.map(([title, copy], index) => (
              <EditorialReveal direction={index % 2 === 0 ? "left" : "right"} key={title}>
                <article className={styles.pillar}>
                  <span className="tag">Our approach</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.storySection} ${styles.foodsBand}`}>
        <div className="container grid-2">
          <EditorialReveal className={styles.storyImage} direction="left">
            <EditorialImage src="/assets/qorma.png" alt="Karachi Qorma representing the wider Aladin food identity" />
          </EditorialReveal>
          <EditorialReveal className={styles.copyColumn} direction="right">
            <SectionIntro
              eyebrow="Aladin Foods"
              title="A wider food identity, made for home."
              copy="The Aladin Foods Tin Pack range carries familiar Pakistani dishes into a convenient format for home while remaining distinct from a freshly served restaurant meal."
            />
            <div className="actions"><ButtonLink href="/aladin-foods">Explore Aladin Foods</ButtonLink></div>
          </EditorialReveal>
        </div>
      </section>

      <CTA
        title="Come for the flavour. Stay for the table."
        copy="Aladin’s carries Karachi’s appetite, openness and generosity into every plate. The setting may evolve. The reason for gathering remains the same."
        actions={[["View the menu", "/menu"], ["Contact the team", "/contact"], ["Franchise enquiry", "/franchise"]]}
      />
    </div>
  );
}
