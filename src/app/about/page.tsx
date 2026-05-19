import { Metadata } from "next";
import Image from "next/image";
import { Award, Clock, MapPin, Heart } from "lucide-react";
import ContactCTA from "@/components/layout/ContactCTA";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { business } from "@/config/business";
import { teamMembers } from "@/data/gallery";

export const metadata: Metadata = {
  title: `About Us | ${business.name}`,
  description: `Serving ${business.address.cityFull} since ${business.founded} with custom trophies, plaques, medals, engraving, and awards for every occasion.`,
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero — storefront image with overlay */}
      <div className="relative h-72 md:h-[30rem] w-7xl mx-auto overflow-hidden">
        <Image
          src="/images/storefront.jpg"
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
          <p className="text-white/60 mt-2">
            Your local award and engraving specialists since 1985.
          </p>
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
        <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4 text-base">
          <p>
            {business.name} — formerly McBroom&apos;s Stamps — has been serving{" "}
            {business.address.cityFull} and the surrounding Polk County area
            since {business.founded}. For over four decades we&apos;ve helped
            schools, sports leagues, businesses, military organizations, and
            individuals celebrate their achievements with quality custom awards.
          </p>
          <p>
            We specialize in engraving and personalization across a wide range
            of products: trophies, plaques, medals, acrylic awards, crystal and
            glass pieces, name badges, rubber stamps, keepsake boxes,
            leatherette journals, clocks, and more. Every product we offer can
            be customized with your text, logo, or artwork.
          </p>
          <p>
            We believe that recognition matters — whether it&apos;s a Little
            League trophy, a retirement plaque, a military shadow box, or a
            business award, the right piece makes the moment last. We&apos;re
            proud to be the people behind those moments for Bartow families and
            organizations.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Meet the Team
            </h2>
            <div className="divider-gold mx-auto w-20" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {teamMembers.map((member) => (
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
                    sizes="(max-width: 640px) 50vw, 25vw"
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

      {/* Values */}
      <section
        style={{ background: "var(--gold-pale)" }}
        className="py-14 px-4"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Clock size={24} />,
                title: "40+ Years",
                desc: "Established in 1985, we have decades of experience with custom awards and engraving.",
              },
              {
                icon: <Award size={24} />,
                title: "12 Categories",
                desc: "From trophies to rubber stamps, we carry a full range of recognition products.",
              },
              {
                icon: <MapPin size={24} />,
                title: "Local & Personal",
                desc: "Walk in or call us. We know our customers and take pride in personalized service.",
              },
              {
                icon: <Heart size={24} />,
                title: "Quality First",
                desc: "We source quality products and stand behind every piece we engrave and sell.",
              },
            ].map((item) => (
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
                  {item.icon}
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
