import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  canShowHomepageMedia,
  canShowMediaFeature,
  getPublishedMediaItems,
  mediaItems,
  type MediaItem,
} from "../src/data/media-items.ts";

const validFeaturedItem: MediaItem = {
  id: "fixture-approved-feature",
  title: "Approved fixture moment",
  approvedPublicFigureDisplayName: null,
  caption: "Fixture content used only for the activation contract test.",
  category: "Events & Launches",
  branch: "Fixture branch",
  city: "Fixture city",
  country: "Fixture country",
  eventDate: "2026-01-15",
  sourcePlatform: "Instagram",
  originalSocialUrl: "https://www.instagram.com/p/approved-fixture/",
  approvedThumbnail: "/assets/contact-hero-desktop.png",
  approvedLocalVideo: null,
  approvedEmbedUrl: "https://www.instagram.com/p/approved-fixture/embed/",
  approvedCaptions: [],
  aspectRatio: "portrait",
  playbackAspectRatio: "portrait",
  posterFocalPosition: "50% 50%",
  featured: true,
  published: true,
  rightsPermission: "confirmed",
  altText: "Approved fixture poster",
  createdAt: "2026-01-15T00:00:00.000Z",
  updatedAt: "2026-01-15T00:00:00.000Z",
};

const draft = { ...validFeaturedItem, id: "fixture-draft", published: false };
const rightsPending = { ...validFeaturedItem, id: "fixture-rights-pending", rightsPermission: "pending" as const };
const missingTitle = { ...validFeaturedItem, id: "fixture-missing-title", title: "" };
const missingSource = { ...validFeaturedItem, id: "fixture-missing-source", originalSocialUrl: "", approvedLocalVideo: null, approvedEmbedUrl: null };
const missingPoster = { ...validFeaturedItem, id: "fixture-missing-poster", approvedThumbnail: null };

assert.equal(getPublishedMediaItems().length, 9, "Initial approved collection must contain nine public records");
assert.equal(canShowMediaFeature(), true, "Approved collection must enable /media and navigation");
assert.equal(canShowHomepageMedia(), true, "Approved collection must meet the Homepage launch threshold");
assert.equal(mediaItems.filter((item) => item.featured).length, 1, "Collection must contain exactly one featured record");
assert.equal(canShowMediaFeature([validFeaturedItem]), true, "One complete approved record must enable /media and navigation");
assert.deepEqual(
  getPublishedMediaItems([validFeaturedItem, draft, rightsPending, missingTitle, missingSource, missingPoster]).map((item) => item.id),
  [validFeaturedItem.id],
  "Draft, rights-pending and incomplete records must remain hidden",
);

const supporting = Array.from({ length: 5 }, (_, index) => ({ ...validFeaturedItem, id: `fixture-card-${index}`, featured: false }));
assert.equal(canShowHomepageMedia([validFeaturedItem, ...supporting]), true, "One featured and five supporting records must enable the Homepage carousel");
assert.equal(canShowHomepageMedia([validFeaturedItem, ...supporting.slice(0, 4)]), false, "Fewer than six public records must not enable the Homepage carousel");
assert.equal(canShowHomepageMedia(supporting), false, "A collection without a featured record must not enable the Homepage carousel");

const [headerSource, footerSource, homepageSource, routeSource] = await Promise.all([
  readFile(new URL("../src/components/site-header.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/components/site-footer.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../src/app/media/page.tsx", import.meta.url), "utf8"),
]);

assert.match(headerSource, /SHOW_MEDIA \? \[\["Media & Moments", "\/media"\]/);
assert.match(footerSource, /SHOW_MEDIA && <Link href="\/media">/);
assert.match(homepageSource, /SHOW_HOMEPAGE_MEDIA && <LatestMediaSection/);
assert.match(routeSource, /if \(!SHOW_MEDIA\) notFound\(\)/);

console.log("PASS: nine official, rights-confirmed records activate Media; one-featured-plus-five threshold and moderation exclusions verified.");
