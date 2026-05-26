"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const empty: FormState = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-14">
        <CheckCircle size={48} className="mx-auto mb-4" style={{ color: "var(--gold)" }} />
        <h3 className="text-xl font-bold text-gray-800 mb-2">Message Sent!</h3>
        <p className="text-gray-500 text-sm">Thanks for reaching out. We&apos;ll get back to you shortly.</p>
        <button onClick={() => setStatus("idle")} className="mt-5 text-sm font-semibold underline" style={{ color: "var(--gold)" }}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Your Name *" error={errors.name}>
          <input type="text" placeholder="Jane Smith" value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className={inputCls(!!errors.name)} />
        </Field>
        <Field label="Email *" error={errors.email}>
          <input type="email" placeholder="jane@example.com" value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className={inputCls(!!errors.email)} />
        </Field>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Phone">
          <input type="tel" placeholder="(863) 555-0000" value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className={inputCls(false)} />
        </Field>
        <Field label="Subject">
          <input type="text" placeholder="Trophy order, question, etc." value={form.subject}
            onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            className={inputCls(false)} />
        </Field>
      </div>
      <Field label="Message *" error={errors.message}>
        <textarea rows={5} placeholder="How can we help you?" value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className={`${inputCls(!!errors.message)} resize-none`} />
      </Field>
      {status === "error" && (
        <p className="text-sm text-red-600 text-center">Something went wrong. Please call us or try again.</p>
      )}
      <button type="submit" disabled={status === "sending"}
        className="w-full py-3.5 rounded-full font-semibold text-white text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
        style={{ background: "var(--navy)" }}>
        {status === "sending" ? "Sending…" : "Send Message →"}
      </button>
    </form>
  );
}

function inputCls(err: boolean) {
  return `w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-colors ${
    err ? "border-red-400 bg-red-50 focus:border-red-500" : "border-gray-200 bg-white focus:border-amber-400"
  }`;
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
