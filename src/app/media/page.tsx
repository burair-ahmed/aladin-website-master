import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionIntro } from "@/components/ui";
import { SHOW_MEDIA } from "@/config/site-features";
import { getFeaturedMediaItem, getPublishedMediaItems } from "@/data/media-items";
import { MediaCard } from "@/features/media/MediaCard";
import { MediaGallery } from "@/features/media/MediaGallery";
import styles from "@/features/media/media.module.css";

export function generateMetadata(): Metadata {
  if (!SHOW_MEDIA) return { title: "Page not found", robots: { index: false, follow: false } };
  return {
    title: "Media & Moments",
    description: "Special visits, events, media appearances and official updates from ALADIN’S By Tanveer Ahmed.",
  };
}

export default function MediaPage() {
  if (!SHOW_MEDIA) notFound();

  const items = getPublishedMediaItems();
  const featured = getFeaturedMediaItem();
  const latestItems = featured ? items.filter((item) => item.id !== featured.id) : items;

  return (
    <div className={styles.page} data-media-page>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">Media & Moments</p>
            <h1>Stories beyond the table.</h1>
            <p>A curated record of special guests, franchise moments, events and updates shared with the ALADIN’S community.</p>
          </div>
          <div className={styles.heroIndex} aria-label="Media archive approach">
            <span>Curated archive</span>
            <strong>Visits. Events. Shared moments.</strong>
            <p>A considered collection of the people and occasions shared around the ALADIN’S table.</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.featuredSection}`}>
        <div className={`container ${styles.featuredLayout}`}>
          <div className={styles.featuredIntro}>
            <SectionIntro eyebrow="Featured moment" title="At the centre of the conversation" copy="A standout visit from the people, occasions and conversations shared around ALADIN’S." />
          </div>
          {featured ? (
            <MediaCard item={featured} featured />
          ) : (
            <div className={styles.emptyState}>
              <h3>A featured moment is not available.</h3>
            </div>
          )}
        </div>
      </section>

      <section className={`section ${styles.updatesSection}`}>
        <div className="container">
          <div className={styles.updatesHeading}>
            <SectionIntro eyebrow="The archive" title="Latest updates" copy="Browse visits, events and guest moments by category, location and year." />
          </div>
          <MediaGallery items={latestItems} />
        </div>
      </section>
    </div>
  );
}
