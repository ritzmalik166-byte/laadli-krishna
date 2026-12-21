"use client";

import { useState } from "react";
import Select from "./Select";
import { Arrow, Check } from "./Icons";

export default function EnquiryForm() {
  const [project, setProject] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<Record<string, boolean>>({});

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next = {
      name: !String(f.get("name")).trim(),
      phone: !/^\d{10}$/.test(String(f.get("phone")).replace(/\D/g, "").slice(-10)),
      project: !project,
    };
    setErr(next);
    if (!Object.values(next).some(Boolean)) setSent(true);
  };

  if (sent) {
    return (
      <div className="form-card form-done" data-reveal>
        <span className="done-mark"><Check size={30} /></span>
        <h3>Radhe Radhe!</h3>
        <p>Thank you. Our team will call you within one working day to plan your visit to {project}.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate data-reveal>
      <h3>Request a callback</h3>
      <p className="form-sub">We usually respond within one working day.</p>
      <label className="field">
        <span className="field-label">Full name</span>
        <input name="name" placeholder="Enter your name" autoComplete="name" aria-invalid={err.name || undefined} />
      </label>
      <label className="field">
        <span className="field-label">Phone number</span>
        <span className="phone-row"><span>+91</span><input name="phone" inputMode="tel" placeholder="10-digit mobile number" autoComplete="tel-national" aria-invalid={err.phone || undefined} /></span>
      </label>
      <label className="field">
        <span className="field-label">Email address</span>
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
      </label>
      <Select label="Project of interest" name="project" placeholder="Select a project" options={["Laadli Govindvan", "Laadli Heights", "Upcoming launches"]} value={project} onChange={setProject} invalid={err.project} />
      <button className="btn btn--gold btn--block" type="submit">Request a Callback <Arrow /></button>
      <p className="form-note">By submitting, you agree to be contacted by Laadli Group about its projects.</p>
    </form>
  );
}
