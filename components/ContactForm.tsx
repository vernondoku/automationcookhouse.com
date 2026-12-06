"use client";
import { useState } from "react";
import { site } from "@/data/site";

type State = "idle" | "sending" | "sent" | "fallback" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [data, setData] = useState<Record<string, string>>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;
    setData(payload);
    setState("sending");
    try {
      const r = await fetch("/api/inquiries/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (r.ok) setState("sent");
      else if (r.status === 503) setState("fallback");
      else setState("error");
    } catch { setState("error"); }
  }

  const mailto = () => {
    const body = `Name: ${data.name}\nCompany: ${data.company}\n\nProblem:\n${data.problem}\n\nWhat happens today:\n${data.today}\n\nSuccessful outcome:\n${data.outcome}`;
    return `mailto:${site.email}?subject=${encodeURIComponent("Project inquiry — " + (data.company || data.name || ""))}&body=${encodeURIComponent(body)}`;
  };

  if (state === "sent") return <p className="form-note" role="status">Thanks — your note is in. We’ll reply by email to learn more about the problem.</p>;
  if (state === "fallback" || state === "error") return (
    <p className="form-note" role="status">
      {state === "error" ? "Something went wrong sending that." : "Direct submissions aren’t switched on yet."} Your note is ready to send by email instead: <a href={mailto()}>open it in your mail app</a>, or write to <a href={`mailto:${site.email}`}>{site.email}</a>.
    </p>
  );

  return (
    <form onSubmit={submit}>
      <div className="field-row">
        <label>Name <input autoComplete="name" maxLength={120} required name="name" /></label>
        <label>Company <input autoComplete="organization" maxLength={160} required name="company" /></label>
      </div>
      <label>Email <input type="email" autoComplete="email" maxLength={254} required name="email" /></label>
      <label>What problem are you trying to solve? <textarea name="problem" rows={4} maxLength={3000} required /></label>
      <label>What happens today? <textarea name="today" rows={4} maxLength={3000} required /></label>
      <label>What would a successful outcome look like? <textarea name="outcome" rows={4} maxLength={3000} required /></label>
      <label className="spam-trap" aria-hidden="true">Leave this field empty <input tabIndex={-1} autoComplete="off" name="website" /></label>
      <button className="button primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Start a Conversation"}</button>
      <p className="form-note" role="status">We’ll use your details only to respond to your inquiry.</p>
    </form>
  );
}
