import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui";
import { SHOW_MEDIA } from "@/config/site-features";
import { getMediaItemById, getPublishedMediaItems } from "@/data/media-items";
import { MediaPlayback } from "@/features/media/MediaPlayback";
import styles from "@/features/media/media.module.css";

type MediaDetailProps = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  if (!SHOW_MEDIA) return [];
  return getPublishedMediaItems().map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: MediaDetailProps): Promise<Metadata> {
  const { id } = await params;
  const item = getMediaItemById(id);
  if (!SHOW_MEDIA || !item) return { title: "Page not found", robots: { index: false, follow: false } };
  return { title: item.title, description: item.caption };
}

export default async function MediaDetailPage({ params }: MediaDetailProps) {
  if (!SHOW_MEDIA) notFound();

  const { id } = await params;
  const item = getMediaItemById(id);
  if (!item) notFound();

  const place = [item.branch, item.city, item.country].filter(Boolean).join(" · ");

  return (
    <article className={styles.detailPage}>
      <header className={`container ${styles.detailHeader}`}>
        <p className="eyebrow">{item.category}</p>
        <h1>{item.title}</h1>
      </header>
      <div className={`container ${styles.detailLayout}`}>
        <MediaPlayback item={item} featured watchLabel="Watch this moment" />
        <div className={styles.detailCopy}>
          {item.approvedPublicFigureDisplayName && <h2>{item.approvedPublicFigureDisplayName}</h2>}
          <p>{item.caption}</p>
          <dl className={styles.detailFacts}>
            {place && <div><dt>Location</dt><dd>{place}</dd></div>}
            {item.eventDate && <div><dt>Date</dt><dd><time dateTime={item.eventDate}>{new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(item.eventDate))}</time></dd></div>}
            <div><dt>Source</dt><dd>{item.sourcePlatform === "Local Media" ? "Local / Client Video" : item.sourcePlatform}</dd></div>
          </dl>
          <div className="actions">
            <a className="button" href={item.originalSocialUrl} target="_blank" rel="noopener noreferrer">View original post</a>
            <ButtonLink href="/media" outline>All Media & Moments</ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}
