"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Minus, Plus, CheckCircle, ArrowRight, ClipboardList } from "lucide-react";
import { useQuote } from "@/contexts/QuoteContext";

interface FormData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  organization: string;
  message: string;
  eventDate: string;
}

const emptyForm: FormData = {
  customerName: "",
  customerEmail: "",
  customerPhone: "",
  organization: "",
  message: "",
  eventDate: "",
};

export default function QuotePage() {
  const { items, removeItem, updateQty, updateNotes, clearCart } = useQuote();
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const validate = () => {
    const errs: Partial<FormData> = {};
    if (!form.customerName.trim()) errs.customerName = "Name is required";
    if (!form.customerEmail.trim()) errs.customerEmail = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail)) errs.customerEmail = "Invalid email";
    if (!form.message.trim()) errs.message = "Please include a message";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (items.length === 0) return;

    setStatus("sending");

    try {
      const payload = {
        ...form,
        items: items.map((i) => ({
          id: i.product.id,
          name: i.product.name,
          quantity: i.quantity,
          notes: i.notes,
        })),
      };

      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error ?? "Something went wrong.");
        setStatus("error");
        return;
      }

      setStatus("success");
      clearCart();
      setForm(emptyForm);
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <CheckCircle size={56} className="mx-auto mb-5" style={{ color: "var(--gold)" }} />
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Quote Request Sent!</h1>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          Thank you! We received your quote request and will contact you soon with details and engraving options.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/catalog" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm hover:opacity-90 transition-opacity" style={{ background: "var(--navy)" }}>
            Continue Browsing <ArrowRight size={14} />
          </Link>
          <Link href="/" className="inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold text-sm border-2 transition-colors hover:bg-gray-50" style={{ borderColor: "var(--navy)", color: "var(--navy)" }}>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Page header */}
      <div style={{ background: "var(--navy)" }} className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-white/50 mb-2">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link> / Quote Request
          </p>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ClipboardList size={28} /> Request a Quote
          </h1>
          <p className="text-white/60 mt-1 text-sm">Review your items below and fill out the form — we&apos;ll get back to you.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <ClipboardList size={56} className="mx-auto text-gray-200 mb-4" />
            <h2 className="text-xl font-semibold text-gray-500 mb-2">Your quote list is empty</h2>
            <p className="text-sm text-gray-400 mb-6">Browse the catalog and add items you&apos;re interested in.</p>
            <Link href="/catalog" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity" style={{ background: "var(--navy)" }}>
              Browse Catalog <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">

            {/* Left: form */}
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Your Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Your Name *" error={errors.customerName}>
                    <input
                      type="text"
                      placeholder="Jane Smith"
                      value={form.customerName}
                      onChange={(e) => setForm((f) => ({ ...f, customerName: e.target.value }))}
                      className={inputCls(!!errors.customerName)}
                    />
                  </Field>
                  <Field label="Email Address *" error={errors.customerEmail}>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      value={form.customerEmail}
                      onChange={(e) => setForm((f) => ({ ...f, customerEmail: e.target.value }))}
                      className={inputCls(!!errors.customerEmail)}
                    />
                  </Field>
                  <Field label="Phone Number">
                    <input
                      type="tel"
                      placeholder="(863) 555-0000"
                      value={form.customerPhone}
                      onChange={(e) => setForm((f) => ({ ...f, customerPhone: e.target.value }))}
                      className={inputCls(false)}
                    />
                  </Field>
                  <Field label="Organization / Team">
                    <input
                      type="text"
                      placeholder="Bartow Little League"
                      value={form.organization}
                      onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))}
                      className={inputCls(false)}
                    />
                  </Field>
                  <Field label="Event / Needed-by Date">
                    <input
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => setForm((f) => ({ ...f, eventDate: e.target.value }))}
                      className={inputCls(false)}
                    />
                  </Field>
                </div>
              </div>

              <Field label="Message / Details *" error={errors.message}>
                <textarea
                  rows={5}
                  placeholder="Tell us about your event, engraving text, quantity needs, or anything else..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className={`${inputCls(!!errors.message)} resize-none`}
                />
              </Field>

              {status === "error" && (
                <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl p-3">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3.5 rounded-full font-semibold text-white text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
                style={{ background: "var(--navy)" }}
              >
                {status === "sending" ? "Sending…" : "Send Quote Request →"}
              </button>
            </div>

            {/* Right: items summary */}
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Your Items ({items.length})
              </h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.product.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <Image src={item.product.imageUrl} alt={item.product.name} fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 leading-tight">{item.product.name}</p>
                      <p className="text-xs font-mono text-gray-400 mt-0.5">{item.product.id}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button type="button" onClick={() => updateQty(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-gray-600">
                          <Minus size={11} />
                        </button>
                        <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                        <button type="button" onClick={() => updateQty(item.product.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-gray-600">
                          <Plus size={11} />
                        </button>
                        <button type="button" onClick={() => removeItem(item.product.id)}
                          className="ml-auto text-gray-300 hover:text-red-400 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Engraving text, color, or notes…"
                        value={item.notes ?? ""}
                        onChange={(e) => updateNotes(item.product.id, e.target.value)}
                        className="mt-2 w-full text-xs border border-gray-200 rounded-lg px-2 py-1.5 resize-none focus:outline-none focus:border-amber-400 placeholder-gray-300"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-100 text-xs text-amber-800">
                <p className="font-semibold mb-1">What happens next?</p>
                <p>After you submit, we&apos;ll review your list and contact you by email or phone with availability, engraving options, and details.</p>
              </div>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}

function inputCls(hasError: boolean) {
  return `w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-colors ${
    hasError ? "border-red-400 focus:border-red-500 bg-red-50" : "border-gray-200 focus:border-amber-400 bg-white"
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
