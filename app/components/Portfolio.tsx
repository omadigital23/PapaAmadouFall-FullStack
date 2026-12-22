import Header from "./Header";
import Hero from "./Hero";
import Section from "./Section";
import StackGrid from "./StackGrid";
import FeaturedProjects from "./FeaturedProjects";
import SupportingProjects from "./SupportingProjects";
import SystemCase from "./SystemCase";
import Experience from "./Experience";
import Contact from "./Contact";
import Footer from "./Footer";
import ScrollReveal from "./ScrollReveal";
import { siteUrl, email, githubUrl, linkedinUrl, omadigitalUrl } from "../data/config";

export default function Portfolio({ fr }: { fr: boolean }) {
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
    url: fr ? siteUrl + "fr/" : siteUrl,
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
    <div lang={fr ? "fr-CA" : "en-CA"}>
      <a className="skip-link" href="#main-content">
        {fr ? "Aller au contenu" : "Skip to main content"}
      </a>

      <Header fr={fr} />

      <main id="main-content">
        <ScrollReveal>
          <Hero fr={fr} />
        </ScrollReveal>

        <Section
          id="projects"
          number={fr ? "01 / PROJETS" : "01 / PROJECTS"}
          title={fr ? "Applications web" : "Web applications"}
          intro={fr ? "Découvre les interfaces, essaie le prototype de support ou consulte le code source." : "See the interfaces, try the support prototype or inspect the source code."}
        >
          <ScrollReveal>
            <FeaturedProjects fr={fr} />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <SupportingProjects fr={fr} />
          </ScrollReveal>
        </Section>

        <Section
          id="system-case"
          number={fr ? "02 / ÉTUDES DE CAS" : "02 / CASE STUDIES"}
          title={fr ? "Comment les API répondent" : "How the APIs respond"}
          intro={fr ? "Choisis un scénario pour suivre une requête dans le code. Ces simulations locales ne transmettent aucune donnée et ne créent aucune commande." : "Choose a scenario to trace a request through the code. These local simulations send no data and create no orders."}
        >
          <ScrollReveal>
            <SystemCase fr={fr} />
          </ScrollReveal>
        </Section>

        <Section
          id="stack"
          number={fr ? "03 / OUTILS" : "03 / TOOLS"}
          title={fr ? "Outils utilisés" : "Tools I use"}
        >
          <ScrollReveal>
            <StackGrid fr={fr} />
          </ScrollReveal>
        </Section>

        <Section
          id="experience"
          number={fr ? "04 / EXPÉRIENCE" : "04 / EXPERIENCE"}
          title={fr ? "Parcours et formation" : "Work and education"}
        >
          <ScrollReveal>
            <Experience fr={fr} />
          </ScrollReveal>
        </Section>

        <ScrollReveal>
          <Contact fr={fr} />
        </ScrollReveal>
      </main>

      <Footer fr={fr} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
