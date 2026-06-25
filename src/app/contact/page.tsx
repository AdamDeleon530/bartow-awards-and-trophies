import { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "./ContactForm";
import { getBusinessConfig } from "@/lib/config";
import { fetchPageContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const [biz, page] = await Promise.all([getBusinessConfig(), fetchPageContent("contact")]);
  return {
    title: page?.seo.title || `Contact Us | ${biz.name}`,
    description: page?.seo.description || "",
  };
}

const MAPS_QUERY = "1560+N+Park+Ave+Bartow+FL+33830";
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
const MAPS_EMBED = `https://maps.google.com/maps?q=${MAPS_QUERY}&output=embed&z=15`;

export default async function ContactPage() {
  const [business, page] = await Promise.all([
    getBusinessConfig(),
    fetchPageContent("contact"),
  ]);

  return (
    <div>
      <div style={{ background: "var(--navy)" }} className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-white/50 mb-2">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link> / Contact
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Contact Us</h1>
          <p className="text-white/60 mt-2 text-sm">{page?.excerpt}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h2>
          <div className="space-y-5">
            <InfoRow icon={<Phone size={18} />} label="Phone">
              <a href={business.phone.href} className="font-semibold hover:underline">{business.phone.display}</a>
            </InfoRow>
            <InfoRow icon={<Mail size={18} />} label="Email">
              <a href={business.email.href} className="font-semibold hover:underline break-all">{business.email.display}</a>
            </InfoRow>
            <InfoRow icon={<MapPin size={18} />} label="Address">
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
                style={{ color: "inherit" }}
              >
                {business.address.line1}<br />{business.address.line2}
              </a>
            </InfoRow>
            <InfoRow icon={<Clock size={18} />} label="Hours">
              <div>
                {business.hours.detail.split("·").map((h) => (
                  <p key={h} className="font-semibold">{h.trim()}</p>
                ))}
                <p className="text-gray-400 text-xs mt-1">({business.hours.note})</p>
              </div>
            </InfoRow>
          </div>

          {(page?.tip_title || page?.tip_body) && (
            <div className="mt-8 p-5 rounded-2xl bg-amber-50 border border-amber-100">
              {page.tip_title && (
                <p className="text-sm font-semibold text-amber-800 mb-1">{page.tip_title}</p>
              )}
              {page.tip_body && (
                <p className="text-sm text-amber-700">{page.tip_body}</p>
              )}
              <Link href="/catalog" className="inline-block mt-3 text-xs font-bold underline" style={{ color: "var(--gold)" }}>
                Browse the catalog →
              </Link>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Send a Message</h2>
          {page?.disclaimer && (
            <p className="text-sm text-gray-500 mb-6">{page.disclaimer}</p>
          )}
          <ContactForm />
        </div>
      </div>

      {/* Map */}
      <div className="px-4 pb-14" style={{ background: "var(--navy)" }}>
        <div className="max-w-7xl mx-auto pt-14 pb-2">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>
              We&apos;d Love to See You
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Come Visit Us
            </h2>
            <p className="text-white/60 text-sm max-w-md mx-auto leading-relaxed">
              Stop by the shop and see everything in person. We&apos;re open Monday through Friday
              and always happy to help you find the perfect piece.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <MapPin size={16} style={{ color: "var(--gold)" }} />
                <span className="text-sm font-semibold text-gray-800">
                  {business.address.line1}, {business.address.line2}
                </span>
              </div>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold px-4 py-1.5 rounded-full text-white transition-opacity hover:opacity-90 whitespace-nowrap"
                style={{ background: "var(--gold)" }}
              >
                Get Directions
              </a>
            </div>
            <iframe
              src={MAPS_EMBED}
              width="100%"
              height="380"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bartow Awards & Gifts location"
            />
          </div>

          <p className="text-center text-white/40 text-xs mt-5 pb-4">
            {business.hours.detail} &nbsp;·&nbsp; {business.hours.note}
          </p>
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
