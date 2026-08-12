import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, CTA, SectionIntro } from "@/components/ui";
import { FoodMotionMedia } from "@/components/homepage/FoodMotionMedia";
import { HomepageCinematicMotion } from "@/components/homepage/HomepageCinematicMotion";
import { SignatureDishGrid } from "@/components/homepage/SignatureDishGrid";
import { LatestMediaSection } from "@/features/media/LatestMediaSection";
import { SHOW_ALADIN_FOODS, SHOW_CANTEEN, SHOW_HOMEPAGE_MEDIA } from "@/config/site-features";
import { ALADIN_FOODS_SHOP_URL, homepageProducts } from "@/data/aladin-foods-products";
import { ArchivedHomepageCanteenSection } from "@/features/canteen/ArchivedHomepageCanteenSection";
import { HmcCertification } from "@/components/hmc-certification";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "ALADIN’S By Tanveer Ahmed | Pakistani Food & Aladin Foods",
  description: "Karachi-rooted Pakistani food, signature restaurant dishes and the Aladin Foods Tin Pack range by Tanveer Ahmed.",
};

const promises = [
  ["Recipes with a past", "Flavours drawn from the kitchens, streets and shared tables of Karachi."],
  ["Presented with intention", "Classic Pakistani dishes plated with restraint, balance and a modern visual language."],
  ["Hospitality that feels natural", "Attentive, unforced and generous from the first welcome to the final cup of tea."],
  ["Karachi in every detail", "A food culture known for depth, diversity and the confidence to bring people together."],
];

const signatures = [
  ["Lamb Shank Nihari", "/assets/nihari.png", "Lamb cooked low and slow in a deeply spiced gravy, finished with ginger, green chilli and fresh coriander."],
  ["Haleem", "/assets/haleem.png", "A slow-cooked blend of meat, grains and lentils, worked until rich, smooth and full of depth."],
  ["Karachi Qorma", "/assets/qorma.png", "A fragrant Karachi-style qorma with slow-cooked meat, a deeply spiced gravy and a savoury, balanced finish."],
] as const;

export default function HomePage() {
  return (
    <div className={styles.homePage} data-homepage-motion-root>
      <HomepageCinematicMotion />
      <section className="hero" data-home-hero>
        <div className={`hero-media ${styles.homeHeroMedia}`} aria-hidden="true">
          <div className={styles.heroDepth} data-home-hero-depth>
            <FoodMotionMedia
              desktopSrc="/assets/home-hero-desktop.webp"
              mobileSrc="/assets/home-hero-mobile.png"
              alt=""
              sizes="100vw"
              priority
              decorative
              motionMode="hero"
              steam="hero"
              desktopPosition="center"
              mobilePosition="center"
            />
          </div>
          <div className={styles.heroAmbientGlow} data-home-hero-glow />
        </div>
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">From Karachi, with flavour</p>
            <h1 className="display">A table full of Karachi.<br />Served for today.</h1>
            <hr className="rule" />
            <p>Recipes shaped by memory, spice and the instinct to serve generously. Aladin’s brings the character of Karachi dining into a modern setting, with food that feels familiar, considered and unmistakably its own.</p>
            <div className="actions">
              <ButtonLink href="/menu" light>View menu</ButtonLink>
              <ButtonLink href="/our-story" outline light>Our story</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.promiseStrip} aria-label="Our promises">
        <div className="promise-grid">
          {promises.map(([title, copy]) => <div className={`promise ${styles.promiseItem}`} key={title} data-home-promise><h3>{title}</h3><p>{copy}</p></div>)}
        </div>
      </section>

      <div className={styles.certificationRow}>
        <div className="container">
          <HmcCertification />
        </div>
      </div>

      <section className={`section ${styles.homeSection} ${styles.mobileHeadingAdjusted}`}>
        <div className="container">
          <SectionIntro eyebrow="The Aladin’s table" title="The dishes that stay with you" copy="Some dishes announce themselves with smoke from the grill. Others take their time, building flavour slowly until the first spoonful says everything." />
          <SignatureDishGrid signatures={signatures} />
          <div className="actions"><ButtonLink href="/menu">Explore the menu</ButtonLink></div>
        </div>
      </section>

      <section className={`section paper ${styles.homeSection} ${styles.mobileHeadingAdjusted}`} data-home-reveal="story" data-home-direction="left">
        <div className="container grid-2">
          <div className={`image-frame ${styles.storyCrop}`} data-testid="homepage-story-crop" data-home-reveal-media>
            <Image src="/assets/story-hero.png" alt="Authentic Karachi heritage architecture featured in the Aladin’s story" fill sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
          <div data-home-reveal-copy>
            <SectionIntro eyebrow="Our story" title="Karachi taught us how to feed people" />
            <p>Karachi is a city that rarely eats quietly. Its food arrives with conversation, strong opinions, second helpings and the expectation that nobody leaves the table unsatisfied.</p>
            <p>Since 2004, Aladin’s has carried forward a simple idea: honour the recipes people know, serve them with sincerity and keep the experience moving with the times.</p>
            <div className="actions"><ButtonLink href="/our-story">Discover our story</ButtonLink></div>
          </div>
        </div>
      </section>

      {SHOW_CANTEEN && (
        <ArchivedHomepageCanteenSection
          sectionClassName={`section dark ${styles.homeSection} ${styles.mobileHeadingAdjusted}`}
          mediaClassName={styles.revealMediaShell}
        />
      )}

      {SHOW_ALADIN_FOODS && (
        <section className={`section dark ${styles.homeSection} ${styles.mobileHeadingAdjusted} ${styles.foodsSection}`} data-home-reveal="foods" data-home-direction="right">
          <div className="container grid-2">
            <div data-home-reveal-copy>
              <SectionIntro
                eyebrow="ALADIN FOODS"
                title="Your favourites, ready for home."
                copy="Explore the Tin Pack range by Tanveer Ahmed, bringing familiar Pakistani dishes into a convenient format for home."
              />
              <div className="actions">
                <ButtonLink href="/aladin-foods" light>Explore the Tin Pack Range</ButtonLink>
                <a className="button button-outline button-light" href={ALADIN_FOODS_SHOP_URL} target="_blank" rel="noopener noreferrer">Shop Aladin Foods</a>
              </div>
            </div>
            <div className={styles.foodsProductPanel} data-home-reveal-media aria-label="Featured Aladin Foods Tin Pack products">
              <div className={styles.foodsProductShelf} aria-hidden="true" />
              {homepageProducts.map((product, index) => (
                <Image
                  className={styles[`foodsProduct${index + 1}`]}
                  src={product.image}
                  alt={product.alt}
                  width={product.displayDimensions[0]}
                  height={product.displayDimensions[1]}
                  sizes="(max-width: 760px) 38vw, 220px"
                  key={product.slug}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`section ${styles.homeSection} ${styles.mobileHeadingAdjusted}`} data-home-reveal="franchise" data-home-direction="left">
        <div className="container grid-2">
          <div className={`image-frame ${styles.franchiseCrop}`} data-testid="homepage-franchise-crop" data-home-reveal-media>
            <Image src="/assets/franchise-hero-desktop.webp" alt="Aladin’s franchise opportunity concept" fill sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
          <div data-home-reveal-copy>
            <SectionIntro eyebrow="Franchise with Aladin’s" title="Take a distinctive Pakistani food brand to your city" />
            <p>We are looking to work with committed partners who understand that a strong restaurant is built from more than recipes alone. Brand discipline, operational clarity, local insight and every guest interaction all matter.</p>
            <div className="actions"><ButtonLink href="/franchise">Start a franchise conversation</ButtonLink></div>
          </div>
        </div>
      </section>

      <section className={`section paper ${styles.homeSection} ${styles.mobileHeadingAdjusted}`} data-home-experience>
        <div className="container">
          <SectionIntro eyebrow="The Aladin’s experience" title="The food brings you in. The feeling brings you back." copy="The service is attentive but never theatrical. The surroundings are polished but comfortable. The table remains the centre of everything." />
          <ul className="feature-list"><li>Family dining</li><li>Group gatherings</li><li>Casual celebrations</li><li>Catering enquiries</li></ul>
          <div className="actions"><ButtonLink href="/contact">Contact / Visit</ButtonLink></div>
        </div>
      </section>

      {SHOW_HOMEPAGE_MEDIA && <LatestMediaSection />}

      <CTA title="Your table is waiting" copy="Explore the menu, discover Aladin Foods or speak with our team about bringing the Aladin’s experience to a new city." actions={[["View menu", "/menu"], ["Contact us", "/contact"], ["Franchise enquiry", "/franchise"]]} />
    </div>
  );
}
