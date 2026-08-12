import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink, SectionIntro } from "@/components/ui";
import {
  ALADIN_FOODS_SHOP_URL,
  featuredProducts,
} from "@/data/aladin-foods-products";
import { AladinFoodsRange } from "@/features/aladin-foods/AladinFoodsRange";
import { AladinFoodsStage } from "@/features/aladin-foods/AladinFoodsStage";
import styles from "./aladin-foods.module.css";

export const metadata: Metadata = {
  title: "Aladin Foods | Tin Pack Pakistani Food Range",
  description: "Discover the official Aladin Foods Tin Pack range by Tanveer Ahmed, with Meat and Vegetarian products for serving at home.",
};

const verifiedPoints = [
  ["Produced in the UK", "The official Aladin Foods range is presented as produced in the United Kingdom."],
  ["By Tanveer Ahmed", "A packaged food range carrying the established ALADIN’S By Tanveer Ahmed identity."],
  ["Meat and vegetarian ranges", "Two clearly organised collections across the current official product range."],
  ["Tin Pack convenience", "A practical packaged format designed to keep familiar dishes within reach at home."],
];

function ExternalShopLink({
  children,
  className = "button",
  href = ALADIN_FOODS_SHOP_URL,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function AladinFoodsPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">ALADIN FOODS</p>
            <h1>Karachi flavours, packed for home.</h1>
            <p>Familiar Pakistani favourites by Tanveer Ahmed, presented in a convenient Tin Pack range for serving at home.</p>
            <div className="actions">
              <ButtonLink href="#range" light>Explore the Range</ButtonLink>
              <ExternalShopLink className="button button-outline button-light">Shop Aladin Foods</ExternalShopLink>
            </div>
          </div>
          <AladinFoodsStage />
        </div>
      </section>

      <section className={styles.featuredSection} aria-label="Featured Aladin Foods range">
        <div className="container">
          <SectionIntro
            eyebrow="The Tin Pack range"
            title="A collection with variety at its centre"
            copy="Explore a growing selection of Meat and Vegetarian favourites, prepared for convenient serving at home."
          />
          <div className={styles.featuredGrid}>
            {featuredProducts.map((product) => (
              <article className={styles.featuredCard} key={product.slug}>
                <div className={styles.featuredImage}>
                  <Image
                    src={product.image}
                    alt={product.alt}
                    width={product.displayDimensions[0]}
                    height={product.displayDimensions[1]}
                    sizes="(max-width: 760px) 92vw, 33vw"
                  />
                </div>
                <div className={styles.featuredCopy}>
                  <span>{product.category}</span>
                  <h2>{product.name}</h2>
                  <ExternalShopLink href={product.officialUrl} className={styles.textLink}>
                    View Product
                  </ExternalShopLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.rangeSection} id="range" aria-label="Current Aladin Foods range">
        <div className="container">
          <SectionIntro
            eyebrow="Current range"
            title="Explore every official pack"
            copy="Explore a growing selection of Meat and Vegetarian favourites, prepared for convenient serving at home."
          />
          <AladinFoodsRange />
          <p className={styles.shopGuidance}>Visit the official Aladin Foods shop for current pricing and availability.</p>
        </div>
      </section>

      <section className={styles.whySection}>
        <div className="container">
          <SectionIntro eyebrow="Why Aladin Foods" title="A practical extension of a food-led brand" />
          <div className={styles.points}>
            {verifiedPoints.map(([title, copy], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className="container">
          <h2>Keep ALADIN’S within reach.</h2>
          <p>Discover the complete Tin Pack range through the official Aladin Foods shop.</p>
          <div className="actions">
            <ExternalShopLink className="button button-light">Shop the Current Range</ExternalShopLink>
            <ButtonLink href="/contact" outline light>Contact the Team</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
