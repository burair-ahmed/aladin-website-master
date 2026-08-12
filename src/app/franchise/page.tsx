import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoForm } from "@/components/demo-form";
import { EditorialImage, Hero, SectionIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Franchise Opportunities | Pakistani Restaurant",
  description:
    "Explore franchise opportunities with Aladin’s, a Karachi-rooted Pakistani food brand built around signature dishes, disciplined operations and thoughtful hospitality.",
};

// Approved terminology for future private/reference material: “Potential model”.

const support = [
  ["Market and format direction", "Review of the proposed territory, customer base and most suitable approved format."],
  ["Site and design guidance", "Direction on site criteria, customer flow, kitchen requirements and brand application."],
  ["Menu and product setup", "Approved menu architecture, recipes, preparation methods, portion standards and packaging direction."],
  ["Supply and sourcing", "Guidance on ingredient specifications and supplier standards, subject to product validation."],
  ["Team training", "Training plans covering product execution, food safety, service and brand standards."],
  ["Pre-opening and launch", "Readiness reviews, menu trials, operational checks and launch direction under the final agreement."],
];

const steps = [
  ["Register your interest", "Tell us about your background, preferred market and operating experience."],
  ["Initial review", "The enquiry is reviewed for strategic, operational and financial fit."],
  ["Discovery conversation", "A focused discussion about the market and a suitable approved format."],
  ["Qualification", "Background checks, financial qualification and territory review take place."],
  ["Site and planning", "The location, operating model and development plan are reviewed."],
  ["Agreement and development", "Approved projects move into design, setup, recruitment and training."],
  ["Opening readiness", "Opening follows agreed readiness checks and the signed franchise agreement."],
];

const signatures = [
  ["Lamb Shank Nihari", "/assets/nihari.png"],
  ["Haleem", "/assets/haleem.png"],
  ["Karachi Qorma", "/assets/qorma.png"],
] as const;

export default function FranchisePage() {
  return (
    <div className="franchise-page">
      <Hero
        eyebrow="Franchise with Aladin’s"
        title="Bring a Karachi table to your city"
        copy="ALADIN’S was built around food people remember and return for. We are looking for committed partners who understand that a strong restaurant takes product discipline, thoughtful hospitality and the patience to protect what makes a brand worth growing."
        desktop="/assets/franchise-hero-desktop.webp"
        mobile="/assets/franchise-hero-mobile.jpg"
        alt="Aladin’s franchise opportunity concept"
        primary={["Register your interest", "#enquiry"]}
        secondary={["Discover the brand", "#opportunity"]}
        small
      />

      <section id="opportunity" className="section franchise-opportunity">
        <div className="container grid-2 opportunity-grid">
          <div>
            <SectionIntro eyebrow="The opportunity" title="A brand with flavour at its core" />
            <p>
              ALADIN’S begins with a clear point of view: Karachi food should arrive with depth,
              generosity and character. Its signature dishes are the reason guests seek the brand
              out and remember it.
            </p>
            <blockquote className="franchise-quote">
              “We are not looking to reproduce a menu. We are looking to reproduce the standard
              behind it.”
            </blockquote>
          </div>
          <EditorialImage src="/assets/nihari.png" alt="Lamb Shank Nihari, an Aladin’s signature dish" />
        </div>
      </section>

      <section className="section franchise-brand">
        <div className="container">
          <div className="franchise-heading-row">
            <SectionIntro eyebrow="Why this brand" title="More than a collection of dishes" />
            <p className="lede">
              Recognisable food, Karachi-rooted flavour and a warm, consistent guest experience
              give the wider brand its character. Operational discipline protects it.
            </p>
          </div>
          <div className="food-ribbon" aria-label="Aladin’s signature dishes">
            {signatures.map(([name, src]) => (
              <figure key={name}>
                <div className="food-ribbon-image">
                  <Image src={src} alt={`Modern presentation of ${name} at Aladin’s`} fill sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="franchise-pillars">
            <article><span className="tag">Food</span><h3>A clear food identity</h3><p>Lamb Shank Nihari, Haleem and Karachi Qorma form the heart of the brand.</p></article>
            <article><span className="tag">Roots</span><h3>A story with real roots</h3><p>The brand draws from Karachi’s generous, direct food culture.</p></article>
            <article><span className="tag">Hospitality</span><h3>A contemporary guest experience</h3><p>Recognisably Pakistani food presented and communicated for today’s customer.</p></article>
            <article><span className="tag">Occasions</span><h3>More than one occasion</h3><p>Potential formats span destination dining and relaxed everyday service, subject to approval.</p></article>
          </div>
        </div>
      </section>

      <section className="section franchise-operator">
        <div className="container operator-grid">
          <div>
            <SectionIntro
              eyebrow="The right fit"
              title="Built for committed operators"
              copy="The strongest franchise relationships are built with hands-on partners who respect the product, understand their market and take responsibility for a consistently warm guest experience."
            />
          </div>
          <div>
            <ul className="feature-list">
              <li>Hands-on commercial leadership</li>
              <li>Hospitality or multi-site experience</li>
              <li>Strong local market knowledge</li>
              <li>Commitment to approved standards</li>
              <li>Ability to build a capable team</li>
              <li>Long-term brand discipline</li>
            </ul>
            <p className="notice">
              Meeting these qualities does not guarantee approval. Every enquiry is subject to
              formal review, market assessment, due diligence and agreement.
            </p>
          </div>
        </div>
      </section>

      <section className="section franchise-support">
        <div className="container">
          <div className="franchise-heading-row">
            <SectionIntro eyebrow="The support journey" title="Support may include" />
            <p className="lede">The scope below is indicative and remains subject to the final franchise agreement.</p>
          </div>
          <div className="support-grid">
            {support.map(([title, copy]) => (
              <article key={title}>
                <span className="tag">May include</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section franchise-process">
        <div className="container">
          <SectionIntro eyebrow="How it works" title="A serious process for a serious partnership" />
          <div className="steps">
            {steps.map(([title, copy]) => (
              <article className="step" key={title}><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
          <p className="notice">
            The order, duration and requirements may vary. An enquiry does not create a franchise
            offer, approval or reservation of territory.
          </p>
        </div>
      </section>

      <section id="enquiry" className="section franchise-enquiry">
        <div className="container enquiry-grid">
          <div>
            <SectionIntro
              eyebrow="Register your interest"
              title="Tell us where you want to take Aladin’s"
              copy="Share enough detail for the team to understand the opportunity and your ability to operate it. This preview does not send or store information."
            />
            <p>No prospectus download is shown because an approved document has not been supplied.</p>
          </div>
          <DemoForm kind="franchise" />
        </div>
      </section>

      <section className="section franchise-faq">
        <div className="container faq-grid">
          <SectionIntro eyebrow="Frequently asked questions" title="The first conversation starts here" />
          <div className="faq">
            <details><summary>How much does a franchise cost?</summary><p>Costs depend on the approved format, market, site condition, equipment and launch requirements. Verified information is shared with qualified applicants at the appropriate stage.</p></details>
            <details><summary>Is a territory available in my city?</summary><p>Territory availability is assessed individually. An enquiry does not reserve or grant a market.</p></details>
            <details><summary>Does Aladin’s provide training?</summary><p>The intended model includes structured training and opening preparation. Exact scope, location, duration and costs must be confirmed in the final agreement.</p></details>
            <details><summary>How long does the process take?</summary><p>Timing varies with applicant readiness, territory, site, permissions, construction and training. No fixed opening timeline is promised.</p></details>
          </div>
        </div>
      </section>

      <section
        data-testid="franchise-final-cta"
        className="bg-[#74452f] px-6 py-16 text-center text-white md:py-20"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            data-testid="franchise-final-cta-heading"
            className="font-serif text-4xl leading-[0.95] tracking-tight md:text-6xl"
          >
            Let’s see whether the fit is right
          </h2>

          <p
            data-testid="franchise-final-cta-copy"
            className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/85"
          >
            A strong franchise begins with honest questions, shared standards and a clear understanding of the work ahead.
          </p>

          <div
            data-testid="franchise-final-cta-actions"
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link href="#register-interest" className="button button-light">
              Register Your Interest
            </Link>
            <Link href="/our-story" className="button button-light button-outline">
              Explore the Aladin’s Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
