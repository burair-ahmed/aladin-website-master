import { getImageProps } from "next/image";
import Image from "next/image";
import Link from "next/link";

export function ButtonLink({ href, children, outline = false, light = false }: { href: string; children: React.ReactNode; outline?: boolean; light?: boolean }) {
  return <Link className={`button${outline ? " button-outline" : ""}${light ? " button-light" : ""}`} href={href}>{children}</Link>;
}

export function Hero({
  eyebrow, title, copy, desktop, mobile, alt, primary, secondary, small = false,
}: {
  eyebrow: string; title: React.ReactNode; copy: string; desktop: string; mobile?: string; alt: string;
  primary: [string, string]; secondary?: [string, string]; small?: boolean;
}) {
  const desktopProps = getImageProps({ src: desktop, alt, fill: true, sizes: "100vw", priority: true }).props;
  const mobileProps = mobile ? getImageProps({ src: mobile, alt, fill: true, sizes: "100vw", priority: true }).props : null;

  return (
    <section className={`hero${small ? " hero-small" : ""}`}>
      <div className="hero-media" aria-hidden="true">
        <picture>
          {mobileProps && <source media="(max-width: 640px)" srcSet={mobileProps.srcSet} sizes={mobileProps.sizes} />}
          <img {...desktopProps} alt="" />
        </picture>
      </div>
      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display">{title}</h1>
          <hr className="rule" />
          <p>{copy}</p>
          <div className="actions">
            <ButtonLink href={primary[1]} light>{primary[0]}</ButtonLink>
            {secondary && <ButtonLink href={secondary[1]} outline light>{secondary[0]}</ButtonLink>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-copy">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="heading">{title}</h2>
      {copy && <p className="lede">{copy}</p>}
    </div>
  );
}

export function EditorialImage({ src, alt }: { src: string; alt: string }) {
  return <div className="image-frame"><Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 50vw" /></div>;
}

export function CTA({ title, copy, actions }: { title: string; copy: string; actions: Array<[string, string]> }) {
  return (
    <section className="cta">
      <div className="container">
        <h2 className="heading">{title}</h2>
        <p className="lede">{copy}</p>
        <div className="actions">
          {actions.map(([label, href], index) => <ButtonLink href={href} key={href} light outline={index > 0}>{label}</ButtonLink>)}
        </div>
      </div>
    </section>
  );
}
