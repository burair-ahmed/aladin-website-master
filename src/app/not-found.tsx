import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="section dark" style={{ minHeight: "65vh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div className="container">
        <p className="eyebrow">404 · Off the menu</p>
        <h1 className="display">This table is not set.</h1>
        <p className="lede" style={{ marginInline: "auto" }}>The page you asked for could not be found. Head back to the main table and begin again.</p>
        <div className="actions" style={{ justifyContent: "center" }}><ButtonLink href="/" light>Return home</ButtonLink></div>
      </div>
    </section>
  );
}
