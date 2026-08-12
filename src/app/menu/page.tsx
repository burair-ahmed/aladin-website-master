import type { Metadata } from "next";
import Image from "next/image";
import { SignatureDishTheatre } from "@/components/menu/SignatureDishTheatre";
import { CTA, Hero, SectionIntro } from "@/components/ui";
import { HmcCertification } from "@/components/hmc-certification";
import styles from "./menu.module.css";

export const metadata: Metadata = {
  title: "Menu | Lamb Shank Nihari, Haleem, Qorma & Pakistani Classics",
  description: "Explore the Aladin’s menu, from Lamb Shank Nihari, Haleem and Karachi Qorma to Sindhi Biryani, grills, breakfast favourites and chai.",
};

const groups = [
  {
    id: "karachi-classics",
    label: "Karachi classics",
    title: "The dishes Karachi grew up with",
    items: ["Paya", "Chicken Karahi", "Namak Mandi", "Qeema Masala"],
    photos: [
      ["Paya", "/assets/food-photography/paya.webp", "Paya served in a white bowl with a slow-cooked lamb shank and coriander", "50% 52%"],
      ["Chicken Karahi", "/assets/food-photography/chicken-karahi.webp", "Chicken Karahi in a black karahi with green chilli, ginger and coriander", "50% 52%"],
      ["Qeema Masala", "/assets/food-photography/qeema-masala.webp", "Qeema Masala served in a white bowl with potato and a spiced oil finish", "50% 50%"],
    ],
  },
  {
    id: "rice",
    label: "Biryani & pulao",
    title: "Rice with a reason to linger",
    items: ["Chicken Sindhi Biryani", "Lamb Sindhi Biryani", "Nawabi Yakhni Pulao"],
    photos: [
      ["Nawabi Yakhni Pulao", "/assets/food-photography/nawabi-yakhni-pulao.webp", "Nawabi Yakhni Pulao with long-grain rice, meat and crisp fried onions", "50% 48%"],
    ],
  },
  {
    id: "grills",
    label: "Grills",
    title: "Smoke, char and spice",
    items: ["Bihari Boti", "Kebabs", "Tandoori dishes"],
    photos: [
      ["Kebabs", "/assets/food-photography/kebabs.webp", "Three grilled kebabs served with cucumber, red onion, tomato and lemon", "50% 50%"],
    ],
  },
  {
    id: "breakfast",
    label: "Breakfast & street food",
    title: "Karachi, early and easy",
    items: ["Halwa Puri", "Bun Kebab", "Puri Paratha Rolls", "Chaat", "Doodh Patti Chai", "Karak Chai", "Falooda"],
    photos: [],
  },
] as const;

export default function MenuPage() {
  return (
    <div className={styles.page}>
      <Hero
        eyebrow="The Aladin’s menu"
        title="The flavours that built our table"
        copy="Slow-cooked Karachi classics, smoke from the grill, fragrant rice and the dishes our guests return for. Explore the food at the heart of Aladin’s."
        desktop="/assets/menu-hero-desktop.webp"
        mobile="/assets/menu-hero-mobile.png"
        alt="Modern presentation of Aladin’s signature dishes"
        primary={["View signature dishes", "#signatures"]}
        small
      />
      <nav className="menu-nav" aria-label="Menu categories">
        <div className="menu-nav-inner">
          <a href="#signatures">Aladin’s Signatures</a>
          {groups.map(({ id, label }) => <a href={`#${id}`} key={id}>{label}</a>)}
        </div>
      </nav>

      <div className={styles.certificationRow}>
        <div className="container">
          <HmcCertification />
        </div>
      </div>

      <SignatureDishTheatre />

      <div className={styles.menuGroups}>
        {groups.map(({ id, label, title, items, photos }, index) => (
          <section id={id} className={`${styles.menuSection}${index % 2 === 0 ? ` ${styles.paper}` : ""}`} key={id}>
            <div className={`container ${styles.groupGrid}`}>
              <SectionIntro eyebrow={label} title={title} />
              <div className={styles.groupContent}>
                <ul className={styles.dishList}>
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {photos.length > 0 && (
                  <div className={styles.photoGallery} aria-label={`${label} photography`}>
                    {photos.map(([dish, image, alt, position]) => (
                      <figure className={styles.dishPhoto} key={dish}>
                        <div className={styles.photoFrame}>
                          <Image
                            src={image}
                            alt={alt}
                            fill
                            sizes="(max-width: 767px) 100vw, (max-width: 1100px) 45vw, 24vw"
                            style={{ objectPosition: position }}
                          />
                        </div>
                        <figcaption>{dish}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className={styles.disclaimer}>
        <div className="container">
          <div className="notice">Prices, allergens and availability will be added once the final live menu is approved.</div>
        </div>
      </section>
      <CTA
        title="Know what you’re having?"
        copy="Explore the dishes shown here, or contact the team with a menu or hospitality enquiry."
        actions={[["Contact the team", "/contact"], ["Explore Aladin Foods", "/aladin-foods"]]}
      />
    </div>
  );
}
