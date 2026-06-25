import Link from "next/link";
import { Phone } from "lucide-react";
import { getBusinessConfig } from "@/lib/config";

export default async function ContactCTA() {
  const business = await getBusinessConfig();
  const { cta } = business;

  return (
    <section className="py-14 px-4" style={{ background: "var(--navy)" }}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-3">{cta.heading}</h2>
        <p className="text-white/70 mb-6">{cta.body}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={business.phone.href}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors text-sm"
          >
            <Phone size={14} /> {business.phone.display}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm hover:opacity-90 transition-opacity"
            style={{ background: "var(--gold)" }}
          >
            {cta.emailLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
