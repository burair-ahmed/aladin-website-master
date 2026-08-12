import Image from "next/image";
import Link from "next/link";
import { SHOW_ALADIN_FOODS, SHOW_CANTEEN, SHOW_MEDIA } from "@/config/site-features";
import { HmcCertification } from "@/components/hmc-certification";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/assets/logo.png" alt="ALADIN’S By Tanveer Ahmed" width={1496} height={634} quality={100} unoptimized />
            <p>Pakistani food with Karachi character, modern presentation and a generous way of serving.</p>
            <HmcCertification compact />
          </div>
          <div className="footer-links">
            <h2>Explore</h2>
            <Link href="/">Home</Link><Link href="/our-story">Our Story</Link><Link href="/menu">Menu</Link>
            {SHOW_ALADIN_FOODS && <Link href="/aladin-foods">Aladin Foods</Link>}
            {SHOW_CANTEEN && <Link href="/canteen">ALADIN’S CANTEEN</Link>}
            {SHOW_MEDIA && <Link href="/media">Media & Moments</Link>}
          </div>
          <div className="footer-links">
            <h2>Connect</h2>
            <Link href="/franchise">Franchise</Link><Link href="/contact">Contact / Visit</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>ALADIN’S By Tanveer Ahmed</span>
          <span>© {new Date().getFullYear()} Aladin’s</span>
        </div>
      </div>
    </footer>
  );
}
