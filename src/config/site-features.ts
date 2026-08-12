import { canShowHomepageMedia, canShowMediaFeature, getPublishedMediaItems } from "@/data/media-items";

export const SHOW_CANTEEN = false;
export const SHOW_ALADIN_FOODS = true;

// Media becomes public with one complete rights-confirmed record. The more
// prominent Homepage carousel has a stricter editorial threshold: one featured
// item and at least five supporting moments.
export const APPROVED_PUBLISHED_MEDIA_COUNT = getPublishedMediaItems().length;
export const SHOW_MEDIA = canShowMediaFeature();
export const SHOW_HOMEPAGE_MEDIA = canShowHomepageMedia();
