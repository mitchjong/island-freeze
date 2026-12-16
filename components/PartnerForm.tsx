"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

const FIELDS = [
  { name: "Name", type: "text", required: true, auto: "name" },
  { name: "Business", type: "text", required: true, auto: "organization" },
  { name: "Location", type: "text", required: true, auto: "address-level2" },
  { name: "Phone", type: "tel", required: false, auto: "tel" },
];

const TYPES = ["Bar or beach club", "Restaurant", "Hotel or resort", "Event", "Franchise outside Aruba"];

// No server: the form prepares an email in the visitor's own mail app.
export default function PartnerForm() {
  const [opened, setOpened] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = Array.from(data.entries())
      .filter(([, v]) => String(v).trim())
      .map(([k, v]) => `${k}: ${v}`);
    const subject = `Island Freeze partner request: ${data.get("Business")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      lines.join("\r\n"),
    )}`;
    setOpened(true);
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {FIELDS.map((f) => (
        <label key={f.name} className="block">
          <span className="mb-1 block font-medium">
            {f.name}
            {!f.required && " (optional)"}
          </span>
          <input name={f.name} type={f.type} required={f.required} autoComplete={f.auto} className="field" />
        </label>
      ))}
      <label className="block">
        <span className="mb-1 block font-medium">Type of business</span>
        <select name="Type" className="field">
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">Message (optional)</span>
        <textarea name="Message" rows={4} className="field" />
      </label>
      <button type="submit" className="btn-deep w-full sm:w-auto">
        Write the email
      </button>
      <p className="text-base" role="status">
        {opened
          ? `Your mail app should now be open. Press send there to reach us. Nothing opened? Email ${CONTACT_EMAIL}.`
          : "This opens an email with your details. You send it from your own mail app."}
      </p>
    </form>
  );
}
