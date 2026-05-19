import { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "./ContactForm";
import { business } from "@/config/business";

export const metadata: Metadata = {
  title: `Contact Us | ${business.name}`,
  description: `Get in touch with ${business.name}. Call, email, or visit us in ${business.address.cityFull}.`,
};

export default function ContactPage() {
  return (
    <div>
      {/* Header */}
      <div style={{ background: "var(--navy)" }} className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-white/50 mb-2">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link> / Contact
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Contact Us</h1>
          <p className="text-white/60 mt-2 text-sm">We&apos;d love to hear from you. Call, email, or stop by.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Info */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h2>
          <div className="space-y-5">
            <InfoRow icon={<Phone size={18} />} label="Phone">
              <a href={business.phone.href} className="font-semibold hover:underline">{business.phone.display}</a>
            </InfoRow>
            <InfoRow icon={<Mail size={18} />} label="Email">
              <a href={business.email.href} className="font-semibold hover:underline break-all">
                {business.email.display}
              </a>
            </InfoRow>
            <InfoRow icon={<MapPin size={18} />} label="Address">
              <span>{business.address.line1}<br />{business.address.line2}</span>
            </InfoRow>
            <InfoRow icon={<Clock size={18} />} label="Hours">
              <div>
                <p className="font-semibold">Monday – Friday</p>
                <p className="text-gray-500 text-sm">10:00 AM – 5:30 PM</p>
                <p className="text-gray-400 text-xs mt-1">(Closed for lunch 1:00 – 2:00 PM daily)</p>
                <p className="text-gray-400 text-xs">Closed weekends</p>
              </div>
            </InfoRow>
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-amber-50 border border-amber-100">
            <p className="text-sm font-semibold text-amber-800 mb-1">Need inspiration?</p>
            <p className="text-sm text-amber-700">
              Browse our catalog to explore trophies, plaques, medals, gifts, and more. See something you like? Just mention it in your message and we&apos;ll take it from there.
            </p>
            <Link href="/catalog" className="inline-block mt-3 text-xs font-bold underline" style={{ color: "var(--gold)" }}>
              Browse the catalog →
            </Link>
          </div>
        </div>

        {/* Contact form */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: "var(--gold-pale)", color: "var(--gold)" }}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-0.5">{label}</p>
        <div className="text-gray-700 text-sm">{children}</div>
      </div>
    </div>
  );
}
