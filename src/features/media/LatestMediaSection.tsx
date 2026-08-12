import { SectionIntro } from "@/components/ui";
import { getPublishedMediaItems } from "@/data/media-items";
import { HomepageMediaCarousel } from "./HomepageMediaCarousel";
import styles from "./media.module.css";

export function LatestMediaSection() {
  const items = getPublishedMediaItems();

  return (
    <section className={`section paper ${styles.latestSection}`} data-home-media-section data-home-reveal="media" data-home-direction="right">
      <div className="container">
        <div className={styles.latestHeading} data-home-reveal-copy>
          <SectionIntro
            eyebrow="ALADIN’S LIVE"
            title="Seen, shared and remembered."
            copy="Celebrity visits, guest reactions, franchise moments and the latest from ALADIN’S social channels."
          />
        </div>
        <div data-home-reveal-media>
          <HomepageMediaCarousel items={items} />
        </div>
      </div>
    </section>
  );
}
