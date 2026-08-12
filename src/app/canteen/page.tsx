import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_CANTEEN } from "@/config/site-features";
import { ArchivedCanteenPage, archivedCanteenMetadata } from "@/features/canteen/ArchivedCanteenPage";

export const metadata: Metadata = SHOW_CANTEEN
  ? archivedCanteenMetadata
  : {
      title: "Page not found",
      description: "The requested page is not available.",
      robots: { index: false, follow: false },
    };

export default function CanteenRoute() {
  if (!SHOW_CANTEEN) notFound();
  return <ArchivedCanteenPage />;
}
