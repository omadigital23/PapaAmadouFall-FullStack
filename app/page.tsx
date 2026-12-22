import Header from "./components/Header";
import Hero from "./components/Hero";
import Section from "./components/Section";
import StackGrid from "./components/StackGrid";
import FeaturedProjects from "./components/FeaturedProjects";
import SupportingProjects from "./components/SupportingProjects";
import SystemCase from "./components/SystemCase";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import { siteUrl, email, githubUrl, linkedinUrl, omadigitalUrl } from "./data/config";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Papa Amadou Fall",
    jobTitle: "Full Stack Engineer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Campbell River",
      addressRegion: "British Columbia",
      addressCountry: "CA",
    },
    url: siteUrl,
    email: `mailto:${email}`,
    sameAs: [githubUrl, linkedinUrl, omadigitalUrl],
    knowsAbout: [
      "React",
      "TypeScript",
      "Next.js",
      "Python",
      "Django",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "AWS",
      "Google Cloud",
      "n8n",
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <ScrollReveal>
          <Hero />
        </ScrollReveal>

        <Section
          id="projects"
          number="01 / SELECTED WORK"
          title="What I’ve built."
          intro="Explore two bilingual products, try the support demo or browse the code on GitHub."
        >
          <ScrollReveal>
            <FeaturedProjects />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <SupportingProjects />
          </ScrollReveal>
        </Section>

        <Section
          id="system-case"
          number="02 / NUBIA AURA"
          title="What happens when a payment is interrupted?"
          intro="A customer can lose their connection after paying. The challenge is keeping the order, payment and stock reservation in sync."
        >
          <ScrollReveal>
            <SystemCase />
          </ScrollReveal>
        </Section>

        <Section
          id="stack"
          number="03 / TOOLS"
          title="My technical stack."
        >
          <ScrollReveal>
            <StackGrid />
          </ScrollReveal>
        </Section>

        <Section
          id="experience"
          number="04 / EXPERIENCE"
          title="From support to software delivery."
        >
          <ScrollReveal>
            <Experience />
          </ScrollReveal>
        </Section>

        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
