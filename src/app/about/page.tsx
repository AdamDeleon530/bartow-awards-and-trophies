import Image from "next/image";
import {
  Award,
  Clock,
  MapPin,
  Heart,
  Star,
  Trophy,
  Medal,
  Gift,
  Users,
  Phone,
  CheckCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ContactCTA from "@/components/layout/ContactCTA";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { getBusinessConfig } from "@/lib/config";
import { fetchPageContent } from "@/lib/content";
import {
  fetchTeamMembers,
  fetchFeatures,
  stripHtml,
} from "@/lib/wordpress";

const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  Clock,
  MapPin,
  Heart,
  Star,
  Trophy,
  Medal,
  Gift,
  Users,
  Phone,
  CheckCircle,
};

function resolveIcon(name: string, size = 24) {
  const Icon = ICON_MAP[name] ?? Award;
  return <Icon size={size} />;
}

export async function generateMetadata() {
  const [biz, page] = await Promise.all([getBusinessConfig(), fetchPageContent("about")]);
  return {
    title: page?.seo.title || `About Us | ${biz.name}`,
    description: page?.seo.description || "",
  };
}


export default async function AboutPage() {
  const [business, page, wpTeam, wpFeatures] = await Promise.all([
    getBusinessConfig(),
    fetchPageContent("about"),
    fetchTeamMembers(),
    fetchFeatures(),
  ]);

  const team =
    wpTeam.length > 0
      ? wpTeam
          .map((m) => ({
            id: String(m.id),
            src: m._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? "",
            alt:
              m._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
              stripHtml(m.title.rendered),
            name: stripHtml(m.title.rendered),
            caption: m.member_role ?? "",
          }))
          .filter((m) => m.src !== "")
      : [];

  const features: { icon: string; title: string; desc: string }[] =
    wpFeatures.length > 0
      ? wpFeatures.map((f) => ({
          icon: f.icon_name ?? "Award",
          title: stripHtml(f.title.rendered),
          desc: stripHtml(f.excerpt.rendered),
        }))
      : [];

  return (
    <div>
      {/* Hero */}
      <div className="relative h-72 md:h-[30rem] w-full overflow-hidden">
        <Image
          src={page?.heroImageUrl || "/images/storefront.jpg"}
          alt="Bartow Awards & Gifts storefront"
          fill
          className="object-cover object-top"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,27,60,0.75) 40%, rgba(10,27,60,0.2) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-10 max-w-7xl mx-auto">
          <div className="mb-3">
            <Breadcrumbs
              crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            About {business.name}
          </h1>
          <p className="text-white/60 mt-2">{page?.excerpt}</p>
        </div>
      </div>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Our Story
          </h2>
          <div className="divider-gold mx-auto w-20" />
        </div>
        <div
          className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4 text-base"
          dangerouslySetInnerHTML={{ __html: page?.content ?? "" }}
        />
      </section>

      {/* Team */}
      {team.length > 0 && (
        <section className="px-4 pb-14">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                Meet the Team
              </h2>
              <div className="divider-gold mx-auto w-20" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-3">
                    <Image
                      src={member.src}
                      alt={member.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  {member.name && (
                    <p className="font-semibold text-gray-800 text-sm">
                      {member.name}
                    </p>
                  )}
                  {member.caption && (
                    <p className="text-xs text-gray-500 mt-0.5 leading-snug">
                      {member.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section
        style={{ background: "var(--gold-pale)" }}
        className="py-14 px-4"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 card-hover text-center"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{
                    background: "var(--navy)",
                    color: "var(--gold-light)",
                  }}
                >
                  {resolveIcon(item.icon, 24)}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
