import Image from "next/image";
import { basePath, resumePath, email, githubUrl } from "../data/config";
import Arrow from "./Arrow";

export default function Hero({ fr }: { fr: boolean }) {
  return (
    <section id="top" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="identity">
          <Image className="portrait" src={`${basePath}/assets/papa-amadou-fall.jpg`}
            width={88} height={88} alt="" unoptimized loading="eager" />
          <div>
            <p className="hero-name">Papa Amadou Fall</p>
            <p className="eyebrow">{fr ? "Développeur full stack" : "Full Stack Engineer"} · <span className="whitespace-nowrap">Campbell River, BC</span></p>
          </div>
        </div>
        <h1 id="hero-title">
          {fr ? "Développement web et " : "Web development and "}
          <span>{fr ? "support bilingue." : "bilingual support."}</span>
        </h1>
        <p className="hero-lede">
          {fr
            ? "J’ai travaillé plus de cinq ans au support technique bilingue sur le projet Vidéotron chez XCM Sourcing. Aujourd’hui, je développe des applications avec React, TypeScript et des API web."
            : "I spent over five years in bilingual technical support on the Videotron project at XCM Sourcing. Today I build applications with React, TypeScript and web APIs."}
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            {fr ? "Voir les projets" : "View projects"} <Arrow />
          </a>
          <a className="button secondary" href={resumePath(fr)} download>
            {fr ? "Télécharger le CV" : "Download Resume"} <Arrow />
          </a>
          <a className="text-link" href={`mailto:${email}`}>{fr ? "Me contacter" : "Contact me"}</a>
        </div>
      </div>

      <aside className="role-card" aria-label={fr ? "Profil" : "Profile highlights"}>
        <div className="role-card-status">
          <span className="status-dot" /> {fr ? "Recherche un poste au Canada" : "Open to Canadian SaaS teams"}
        </div>
        <p className="role-card-label">{fr ? "En bref" : "At a glance"}</p>
        <ul>
          <li><span>2</span><b>{fr ? "Projets bilingues avec code public" : "Bilingual products with public code"}</b></li>
          <li><span>{fr ? "+ de 5 ans" : "5+ years"}</span><b>{fr ? "Support technique chez XCM" : "Technical support at Videotron via XCM"}</b></li>
          <li><span>FR / EN</span><b>{fr ? "Support en français et en anglais" : "Customer support in both languages"}</b></li>
        </ul>
        <a href={githubUrl}>{fr ? "Mon profil GitHub" : "Explore my GitHub"} <Arrow /></a>
      </aside>
    </section>
  );
}
