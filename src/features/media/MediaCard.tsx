import Link from "next/link";
import type { MediaItem } from "@/data/media-items";
import { MediaPlayback } from "./MediaPlayback";
import styles from "./media.module.css";

const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

function platformLabel(item: MediaItem) {
  return item.sourcePlatform === "Local Media" ? "Local / Client Video" : item.sourcePlatform;
}

export function MediaCard({ item, featured = false }: { item: MediaItem; featured?: boolean }) {
  const place = [item.branch, item.city, item.country].filter(Boolean).join(" · ");

  return (
    <article className={`${styles.card} ${featured ? styles.featuredCard : ""}`} data-media-card>
      <MediaPlayback
        item={item}
        featured={featured}
        posterSizes={featured ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"}
        watchLabel={featured ? "Watch Featured Moment" : "Watch"}
      />
      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <span>{item.category}</span>
          <span>{platformLabel(item)}</span>
        </div>
        <h3><Link href={`/media/${item.id}`}>{item.title}</Link></h3>
        <div className={styles.cardActions}>
          <Link href={`/media/${item.id}`}>View moment</Link>
          <a href={item.originalSocialUrl} target="_blank" rel="noopener noreferrer">
            Original source<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        {item.approvedPublicFigureDisplayName && <p className={styles.figureName}>{item.approvedPublicFigureDisplayName}</p>}
        <p className={styles.cardDescription}>{item.caption}</p>
        {(place || item.eventDate) && (
          <div className={styles.cardFacts}>
            {place && <span>{place}</span>}
            {item.eventDate && <time dateTime={item.eventDate}>{dateFormatter.format(new Date(item.eventDate))}</time>}
          </div>
        )}
      </div>
    </article>
  );
}
