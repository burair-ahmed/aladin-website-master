"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section dark" style={{ minHeight: "60vh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div className="container">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display">The kitchen hit a pause.</h1>
        <div className="actions" style={{ justifyContent: "center" }}><button className="button button-light" onClick={reset}>Try again</button></div>
      </div>
    </section>
  );
}
