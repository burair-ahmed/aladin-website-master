"use client";

import { FormEvent, useState } from "react";

export function ContactPreviewForm() {
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setMessage("Please complete the required fields highlighted by your browser.");
      form.reportValidity();
      return;
    }
    setMessage("Thank you. The form experience is working; the live enquiry destination will be connected before launch.");
    form.reset();
  }

  return (
    <form className="form" onSubmit={submit} data-preview-form="contact" data-network-submit="disabled">
      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-name">Full name</label>
          <input id="contact-name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email address</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-phone">Phone number <span>(optional)</span></label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="contact-reason">Reason for enquiry</label>
          <select id="contact-reason" name="reason" required defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Dining enquiry</option>
            <option>Menu enquiry</option>
            <option>Aladin Foods enquiry</option>
            <option>Franchise enquiry</option>
            <option>General enquiry</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" required />
      </div>
      <div><button className="button" type="submit">Review enquiry</button></div>
      <p className="form-status" role="status" aria-live="polite">{message}</p>
    </form>
  );
}
