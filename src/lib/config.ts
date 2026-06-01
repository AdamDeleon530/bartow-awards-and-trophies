import { business as fallback } from "@/config/business";

export interface BusinessConfig {
  name: string;
  namePrimary: string;
  nameSuffix: string;
  founded: number;
  phone: { display: string; href: string };
  email: { display: string; href: string };
  address: { line1: string; line2: string; city: string; cityFull: string };
  hours: { short: string; detail: string; note: string };
  cta: { heading: string; body: string; emailLabel: string };
  footer: { tagline: string };
  facebookUrl: string;
}

const WP_API = "https://bartowawards.com/wp-json/bartow/v1";

export async function getBusinessConfig(): Promise<BusinessConfig> {
  try {
    const res = await fetch(`${WP_API}/config`, { next: { revalidate: 3600 } });
    if (!res.ok) return fallback;
    const d = await res.json();
    const phone = d.phone_display || fallback.phone.display;
    const email = d.email || fallback.email.display;
    return {
      name: d.name || fallback.name,
      namePrimary: d.name_primary || fallback.namePrimary,
      nameSuffix: d.name_suffix || fallback.nameSuffix,
      founded: Number(d.founded) || fallback.founded,
      phone: {
        display: phone,
        href: `tel:${phone.replace(/\D/g, "")}`,
      },
      email: {
        display: email,
        href: `mailto:${email}`,
      },
      address: {
        line1: d.address_line1 || fallback.address.line1,
        line2: d.address_line2 || fallback.address.line2,
        city: d.address_city || fallback.address.city,
        cityFull: d.address_city_full || fallback.address.cityFull,
      },
      hours: {
        short: d.hours_short || fallback.hours.short,
        detail: d.hours_detail || fallback.hours.detail,
        note: d.hours_note || fallback.hours.note,
      },
      cta: {
        heading: d.cta_heading || fallback.cta.heading,
        body: d.cta_body || fallback.cta.body,
        emailLabel: d.cta_email_label || fallback.cta.emailLabel,
      },
      footer: {
        tagline: d.footer_tagline || fallback.footer.tagline,
      },
      facebookUrl: d.facebook_url || fallback.facebookUrl,
    };
  } catch {
    return fallback;
  }
}
