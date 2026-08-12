import type { Metadata } from "next";
import { ContactPreviewForm } from "@/components/contact-preview-form";
import { ButtonLink, CTA, Hero, SectionIntro } from "@/components/ui";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact & Visit",
  description: "Contact the Aladin’s team about dining, the menu, Aladin Foods or franchise opportunities.",
};

const contactPaths = [
  ["Dining enquiries", "Questions about the restaurant experience, group dining and hospitality."],
  ["Menu and Aladin Foods", "Discuss signature dishes, the restaurant menu or the Aladin Foods Tin Pack range."],
  ["Franchise and general", "Start a franchise conversation or share another enquiry with the team."],
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <Hero
        eyebrow="Contact Aladin’s"
        title="A warm welcome starts with a conversation."
        copy="Tell us what you would like to discuss, from dining and menu enquiries to Aladin Foods and franchise opportunities."
        desktop="/assets/contact-hero-desktop.png"
        mobile="/assets/contact-hero-mobile.png"
        alt="Warm Aladin’s arrival and hospitality setting"
        primary={["Explore the menu", "/menu"]}
        small
      />

      <section className={`${styles.section} ${styles.paper}`}>
        <div className="container">
          <SectionIntro
            eyebrow="Contact and visit"
            title="Start with the right conversation"
            copy="Choose the enquiry route that best matches what you would like to discuss."
          />
          <div className={styles.contactCards}>
            {contactPaths.map(([title, copy], index) => (
              <article className={styles.contactCard} key={title}>
                <span className={styles.cardIndex}>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.enquiryGrid}`}>
          <div className={styles.enquiryCopy}>
            <SectionIntro eyebrow="Speak to the right team" title="One message. The right conversation." />
            <p>Choose the subject that best matches your enquiry and add the details that will help the team understand what you need.</p>
            <ul className="feature-list">
              <li>Dining enquiry</li>
              <li>Menu enquiry</li>
              <li>Aladin Foods enquiry</li>
              <li>Franchise enquiry</li>
            </ul>
          </div>
          <ContactPreviewForm />
        </div>
      </section>

      <section className={`${styles.section} ${styles.businessBand}`}>
        <div className={`container ${styles.businessGrid}`}>
          <SectionIntro
            eyebrow="Business enquiries"
            title="Interested in bringing Aladin’s to your city?"
            copy="Franchise enquiries follow a separate review process focused on market fit, operating experience and the proposed location."
          />
          <div className="actions"><ButtonLink href="/franchise" light>Visit the franchise page</ButtonLink></div>
        </div>
      </section>

      <CTA
        title="Begin with the food."
        copy="Explore the approved menu preview and Karachi-rooted story, then use the enquiry form when you are ready to speak with the team."
        actions={[["Explore the menu", "/menu"], ["Discover our story", "/our-story"]]}
      />
    </div>
  );
}
