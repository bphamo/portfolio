import type { Metadata } from "next";
import ContactSection from "@/components/contact-section";
import ExperienceSection from "@/components/experience-section";
import HeroSection from "@/components/hero-section";
import QuoteSection from "@/components/quote-section";
import ReadingSection from "@/components/reading-section";
import SkillsSection from "@/components/skills-section";
import StackSection from "@/components/stack-section";
import { config } from "@/config";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const [city, region] = config.location.split(", ");

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.fullName,
  alternateName: `${config.name} Pham`,
  url: config.siteUrl,
  jobTitle: config.jobTitle,
  address: {
    "@type": "PostalAddress",
    addressLocality: city,
    addressRegion: region,
    addressCountry: "CA",
  },
  alumniOf: config.education.items.map(({ school }) => ({
    "@type": "CollegeOrUniversity",
    name: school,
  })),
  sameAs: [config.social.github.url, config.social.githubOrg.url, config.social.linkedin.url],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <HeroSection />
      <ExperienceSection />
      <QuoteSection />
      <SkillsSection />
      <StackSection />
      <ReadingSection />
      <ContactSection />
    </>
  );
}
