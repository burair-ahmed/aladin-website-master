export const MEDIA_CATEGORIES = [
  "Celebrity Visits",
  "Shoutouts & Endorsements",
  "Franchise Moments",
  "Events & Launches",
  "Latest Social Updates",
] as const;

export const MEDIA_SOURCE_PLATFORMS = ["Instagram", "Facebook", "YouTube", "TikTok", "Local Media"] as const;

export type MediaCategory = (typeof MEDIA_CATEGORIES)[number];
export type MediaSourcePlatform = (typeof MEDIA_SOURCE_PLATFORMS)[number];
export type MediaAspectRatio = "portrait" | "landscape" | "square";
export type MediaRightsStatus = "confirmed" | "pending" | "restricted";

export type MediaCaptionTrack = {
  src: string;
  srcLang: string;
  label: string;
  default?: boolean;
};

export type MediaItem = {
  id: string;
  title: string;
  approvedPublicFigureDisplayName: string | null;
  caption: string;
  category: MediaCategory;
  branch: string;
  city: string;
  country: string;
  eventDate: string | null;
  sourcePlatform: MediaSourcePlatform;
  originalSocialUrl: string;
  approvedThumbnail: string | null;
  approvedLocalVideo: string | null;
  approvedEmbedUrl: string | null;
  approvedCaptions: readonly MediaCaptionTrack[];
  aspectRatio: MediaAspectRatio;
  playbackAspectRatio: MediaAspectRatio;
  posterFocalPosition: string;
  previewStartSeconds?: number;
  previewEndSeconds?: number;
  featured: boolean;
  published: boolean;
  rightsPermission: MediaRightsStatus;
  altText: string;
  createdAt: string;
  updatedAt: string;
};

const OFFICIAL_SITE = "https://www.aladinkebabish.co.uk/";

// Every public record below is sourced from video published or embedded by the
// client's official website. Copy describes the documented moment only and
// does not convert a visit or guest reaction into an endorsement claim.
export const mediaItems: readonly MediaItem[] = [
  {
    id: "younus-khan-special-guest-visit",
    title: "Younus Khan visits ALADIN’S",
    approvedPublicFigureDisplayName: "Younus Khan",
    caption: "A special-guest visit shared through the official ALADIN’S website.",
    category: "Celebrity Visits",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: "2026-07-28",
    sourcePlatform: "Local Media",
    originalSocialUrl: `${OFFICIAL_SITE}wp-content/uploads/2026/07/Aladin-Younus-Khan-280726.mp4`,
    approvedThumbnail: "/assets/media/posters/younus-khan.webp",
    approvedLocalVideo: `${OFFICIAL_SITE}wp-content/uploads/2026/07/Aladin-Younus-Khan-280726.mp4`,
    approvedEmbedUrl: null,
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "portrait",
    posterFocalPosition: "50% 42%",
    previewStartSeconds: 2,
    previewEndSeconds: 8,
    featured: true,
    published: true,
    rightsPermission: "confirmed",
    altText: "Younus Khan during a special-guest visit to ALADIN’S",
    createdAt: "2026-07-28T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "naya-dastarkhwan-moment-two",
    title: "A Naya Dastarkhwan moment",
    approvedPublicFigureDisplayName: null,
    caption: "A short moment from the Naya Dastarkhwan feature published by the official ALADIN’S website.",
    category: "Events & Launches",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: "2026-03-16",
    sourcePlatform: "Local Media",
    originalSocialUrl: `${OFFICIAL_SITE}wp-content/uploads/2026/03/VID-20260316-WA0003.mp4`,
    approvedThumbnail: "/assets/media/posters/naya-dastarkhwan-two.webp",
    approvedLocalVideo: `${OFFICIAL_SITE}wp-content/uploads/2026/03/VID-20260316-WA0003.mp4`,
    approvedEmbedUrl: null,
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "portrait",
    posterFocalPosition: "50% 38%",
    featured: false,
    published: true,
    rightsPermission: "confirmed",
    altText: "A moment from the Naya Dastarkhwan feature",
    createdAt: "2026-03-16T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "naya-dastarkhwan-moment-one",
    title: "Around the Naya Dastarkhwan table",
    approvedPublicFigureDisplayName: null,
    caption: "A second official short-form moment from ALADIN’S Naya Dastarkhwan feature.",
    category: "Events & Launches",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: "2026-03-15",
    sourcePlatform: "Local Media",
    originalSocialUrl: `${OFFICIAL_SITE}wp-content/uploads/2026/03/VID-20260315-WA0008.mp4`,
    approvedThumbnail: "/assets/media/posters/naya-dastarkhwan-one.webp",
    approvedLocalVideo: `${OFFICIAL_SITE}wp-content/uploads/2026/03/VID-20260315-WA0008.mp4`,
    approvedEmbedUrl: null,
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "portrait",
    posterFocalPosition: "50% 44%",
    featured: false,
    published: true,
    rightsPermission: "confirmed",
    altText: "Guests around the table during the Naya Dastarkhwan feature",
    createdAt: "2026-03-15T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "kubra-khan-special-guest-visit",
    title: "Kubra Khan at ALADIN’S",
    approvedPublicFigureDisplayName: "Kubra Khan",
    caption: "A special-guest visit presented in the official ALADIN’S media collection.",
    category: "Celebrity Visits",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: "2024-12-15",
    sourcePlatform: "Local Media",
    originalSocialUrl: `${OFFICIAL_SITE}wp-content/uploads/2024/12/VID-20241215-WA0014.mp4`,
    approvedThumbnail: "/assets/media/posters/kubra-khan.webp",
    approvedLocalVideo: `${OFFICIAL_SITE}wp-content/uploads/2024/12/VID-20241215-WA0014.mp4`,
    approvedEmbedUrl: null,
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "landscape",
    posterFocalPosition: "50% 50%",
    featured: false,
    published: true,
    rightsPermission: "confirmed",
    altText: "Kubra Khan during a special-guest visit to ALADIN’S",
    createdAt: "2024-12-15T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "tanveer-ahmed-hum-tv-awards",
    title: "Tanveer Ahmed at the Hum TV Awards",
    approvedPublicFigureDisplayName: "Tanveer Ahmed",
    caption: "An awards-night moment from the official ALADIN’S media collection.",
    category: "Events & Launches",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: "2024-12-15",
    sourcePlatform: "Local Media",
    originalSocialUrl: `${OFFICIAL_SITE}wp-content/uploads/2024/12/VID-20241215-WA0009.mp4`,
    approvedThumbnail: "/assets/media/posters/tanveer-ahmed-hum-tv-awards.webp",
    approvedLocalVideo: `${OFFICIAL_SITE}wp-content/uploads/2024/12/VID-20241215-WA0009.mp4`,
    approvedEmbedUrl: null,
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "landscape",
    posterFocalPosition: "50% 50%",
    featured: false,
    published: true,
    rightsPermission: "confirmed",
    altText: "Tanveer Ahmed at the Hum TV Awards",
    createdAt: "2024-12-15T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "darren-sammy-special-guest-visit",
    title: "Darren Sammy visits ALADIN’S",
    approvedPublicFigureDisplayName: "Darren Sammy",
    caption: "A special-guest visit archived by the official ALADIN’S gallery.",
    category: "Celebrity Visits",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: null,
    sourcePlatform: "YouTube",
    originalSocialUrl: "https://youtu.be/lsQqn2vcOgA",
    approvedThumbnail: "/assets/media/posters/darren-sammy.webp",
    approvedLocalVideo: null,
    approvedEmbedUrl: "https://www.youtube-nocookie.com/embed/lsQqn2vcOgA?autoplay=1&rel=0",
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "landscape",
    posterFocalPosition: "50% 50%",
    featured: false,
    published: true,
    rightsPermission: "confirmed",
    altText: "Darren Sammy during a special-guest visit to ALADIN’S",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "imran-khan-guest-feedback",
    title: "Imran Khan shares guest feedback",
    approvedPublicFigureDisplayName: "Imran Khan",
    caption: "Recorded guest feedback preserved in the official ALADIN’S gallery.",
    category: "Latest Social Updates",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: null,
    sourcePlatform: "YouTube",
    originalSocialUrl: "https://youtu.be/C1WmfXXACfo",
    approvedThumbnail: "/assets/media/posters/imran-khan-feedback.webp",
    approvedLocalVideo: null,
    approvedEmbedUrl: "https://www.youtube-nocookie.com/embed/C1WmfXXACfo?autoplay=1&rel=0",
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "landscape",
    posterFocalPosition: "50% 50%",
    featured: false,
    published: true,
    rightsPermission: "confirmed",
    altText: "Imran Khan sharing recorded guest feedback",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "fakhar-zaman-guest-feedback",
    title: "Fakhar Zaman shares guest feedback",
    approvedPublicFigureDisplayName: "Fakhar Zaman",
    caption: "Recorded guest feedback preserved in the official ALADIN’S gallery.",
    category: "Latest Social Updates",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: null,
    sourcePlatform: "YouTube",
    originalSocialUrl: "https://youtu.be/9a5nh5KrFqs",
    approvedThumbnail: "/assets/media/posters/fakhar-zaman-feedback.webp",
    approvedLocalVideo: null,
    approvedEmbedUrl: "https://www.youtube-nocookie.com/embed/9a5nh5KrFqs?autoplay=1&rel=0",
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "landscape",
    posterFocalPosition: "50% 50%",
    featured: false,
    published: true,
    rightsPermission: "confirmed",
    altText: "Fakhar Zaman sharing recorded guest feedback",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
  {
    id: "yasir-hameed-guest-feedback",
    title: "Yasir Hameed shares guest feedback",
    approvedPublicFigureDisplayName: "Yasir Hameed",
    caption: "Recorded guest feedback preserved in the official ALADIN’S gallery.",
    category: "Latest Social Updates",
    branch: "",
    city: "London",
    country: "United Kingdom",
    eventDate: null,
    sourcePlatform: "YouTube",
    originalSocialUrl: "https://youtu.be/N1ps7MHM4xI",
    approvedThumbnail: "/assets/media/posters/yasir-hameed-feedback.webp",
    approvedLocalVideo: null,
    approvedEmbedUrl: "https://www.youtube-nocookie.com/embed/N1ps7MHM4xI?autoplay=1&rel=0",
    approvedCaptions: [],
    aspectRatio: "portrait",
    playbackAspectRatio: "landscape",
    posterFocalPosition: "50% 50%",
    featured: false,
    published: true,
    rightsPermission: "confirmed",
    altText: "Yasir Hameed sharing recorded guest feedback",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2026-08-03T00:00:00.000Z",
  },
];

function byNewestEvent(first: MediaItem, second: MediaItem) {
  const firstDate = first.eventDate ? new Date(first.eventDate).getTime() : Number.NEGATIVE_INFINITY;
  const secondDate = second.eventDate ? new Date(second.eventDate).getTime() : Number.NEGATIVE_INFINITY;
  return secondDate - firstDate;
}

function hasText(value: string) {
  return value.trim().length > 0;
}

function hasUsablePoster(item: MediaItem) {
  return Boolean(item.approvedThumbnail?.trim());
}

function hasApprovedSource(item: MediaItem) {
  return Boolean(item.originalSocialUrl.trim() && (item.approvedLocalVideo?.trim() || item.approvedEmbedUrl?.trim()));
}

export function isPublicMediaItem(item: MediaItem) {
  return item.published
    && item.rightsPermission === "confirmed"
    && hasText(item.title)
    && MEDIA_CATEGORIES.includes(item.category)
    && hasApprovedSource(item)
    && hasUsablePoster(item);
}

export function getPublishedMediaItems(source: readonly MediaItem[] = mediaItems) {
  return source.filter(isPublicMediaItem).toSorted(byNewestEvent);
}

export function getFeaturedMediaItem(source: readonly MediaItem[] = mediaItems) {
  return getPublishedMediaItems(source).find((item) => item.featured) ?? null;
}

export function getMediaItemById(id: string, source: readonly MediaItem[] = mediaItems) {
  return getPublishedMediaItems(source).find((item) => item.id === id) ?? null;
}

export function canShowMediaFeature(source: readonly MediaItem[] = mediaItems) {
  return getPublishedMediaItems(source).length >= 1;
}

export function canShowHomepageMedia(source: readonly MediaItem[] = mediaItems) {
  const publishedItems = getPublishedMediaItems(source);
  return publishedItems.length >= 6 && publishedItems.some((item) => item.featured);
}
