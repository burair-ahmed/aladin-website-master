import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "ALADIN’S By Tanveer Ahmed | Pakistani Food & Aladin Foods",
    template: "%s | ALADIN’S By Tanveer Ahmed",
  },
  description:
    "Karachi-rooted Pakistani food, signature restaurant dishes and the Aladin Foods Tin Pack range by Tanveer Ahmed.",
  openGraph: {
    title: "ALADIN’S By Tanveer Ahmed | Pakistani Food & Aladin Foods",
    description: "Karachi-rooted Pakistani food, signature restaurant dishes and the Aladin Foods Tin Pack range by Tanveer Ahmed.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ALADIN’S By Tanveer Ahmed | Pakistani Food & Aladin Foods",
    description: "Karachi-rooted Pakistani food, signature restaurant dishes and the Aladin Foods Tin Pack range by Tanveer Ahmed.",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
