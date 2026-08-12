import type { MediaItem, MediaSourcePlatform } from "@/data/media-items";

export type MediaModerationStatus = "pending" | "approved" | "rejected" | "archived";
export type MediaSyncMode = "MANUAL_APPROVED" | "API_SYNC";

export type MediaCandidate = MediaItem & {
  moderationStatus: MediaModerationStatus;
  importedAt: string;
};

export interface MediaSourceAdapter {
  readonly source: MediaSourcePlatform | "Manual";
  readonly mode: MediaSyncMode;
  fetchCandidates(): Promise<readonly MediaCandidate[]>;
}

export type SocialAdapterEnvironment = {
  instagram?: {
    accessToken: string;
    businessAccountId: string;
  };
  youtube?: {
    apiKey: string;
    channelId: string;
    uploadsPlaylistId?: string;
  };
  tiktok?: {
    clientKey: string;
    clientSecret: string;
    accessToken: string;
  };
};

export function createManualMediaAdapter(items: readonly MediaCandidate[]): MediaSourceAdapter {
  return {
    source: "Manual",
    mode: "MANUAL_APPROVED",
    async fetchCandidates() {
      return items;
    },
  };
}

// API clients can be attached behind this boundary once the client supplies
// official account identifiers and credentials. Imported records remain
// candidates until moderation and rights checks approve them for publication.
export function createApiMediaAdapter(
  source: Exclude<MediaSourcePlatform, "Facebook" | "Local Media">,
  fetchCandidates: () => Promise<readonly MediaCandidate[]>,
): MediaSourceAdapter {
  return { source, mode: "API_SYNC", fetchCandidates };
}

export function approveCandidate(candidate: MediaCandidate): MediaItem {
  return {
    ...candidate,
    published: candidate.moderationStatus === "approved" && candidate.rightsPermission === "confirmed",
  };
}
