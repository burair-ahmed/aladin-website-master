"use client";

import { FormEvent, useState } from "react";

export function DemoForm({ kind = "contact" }: { kind?: "contact" | "franchise" }) {
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setMessage("Demo complete — no information was sent or stored.");
    form.reset();
  }

  return (
    <form className="form" id={kind === "franchise" ? "register-interest" : undefined} onSubmit={submit}>
      <div className="notice">This preview validates in your browser only. It does not send or store personal information.</div>
      <div className="form-grid">
        <div className="field"><label htmlFor={`${kind}-name`}>Full name</label><input id={`${kind}-name`} name="name" autoComplete="name" required /></div>
        <div className="field"><label htmlFor={`${kind}-email`}>Email address</label><input id={`${kind}-email`} name="email" type="email" autoComplete="email" required /></div>
      </div>
      <div className="form-grid">
        <div className="field"><label htmlFor={`${kind}-phone`}>Phone number <span>(optional)</span></label><input id={`${kind}-phone`} name="phone" type="tel" autoComplete="tel" /></div>
        {kind === "franchise" ? (
          <div className="field"><label htmlFor="territory">City or proposed territory</label><input id="territory" name="territory" required /></div>
        ) : (
          <div className="field"><label htmlFor="reason">Reason for enquiry</label><select id="reason" name="reason" required defaultValue=""><option value="" disabled>Select one</option><option>Restaurant and visit</option><option>Group booking</option><option>Catering</option><option>Feedback</option><option>Franchise enquiry</option><option>Other</option></select></div>
        )}
      </div>
      {kind === "franchise" && (
        <div className="form-grid">
          <div className="field"><label htmlFor="country">Country</label><input id="country" name="country" autoComplete="country-name" required /></div>
          <div className="field"><label htmlFor="format">Preferred format</label><select id="format" name="format" required defaultValue=""><option value="" disabled>Select one</option><option>ALADIN’S Restaurant</option><option>Unsure</option></select></div>
        </div>
      )}
      <div className="field"><label htmlFor={`${kind}-message`}>{kind === "franchise" ? "Operating background and interest" : "Message"}</label><textarea id={`${kind}-message`} name="message" required /></div>
      <label className="checkbox"><input type="checkbox" name="demo-consent" required /> <span>I understand this is a non-submitting client demo and consent information will be added before launch.</span></label>
      <div><button className="button" type="submit">{kind === "franchise" ? "Register interest" : "Preview submission"}</button></div>
      <p className="form-status" role="status" aria-live="polite">{message}</p>
    </form>
  );
}
