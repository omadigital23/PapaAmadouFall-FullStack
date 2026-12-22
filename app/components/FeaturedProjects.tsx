import Image from "next/image";
import { basePath, githubUrl, omadigitalUrl } from "../data/config";
import Arrow from "./Arrow";

export default function FeaturedProjects({ fr }: { fr: boolean }) {
  const projects = [
    {
      title: "NUBIA AURA", repo: "NUBIAAURA", id: "checkout",
      image: "nubia-home.webp", width: 1200, height: 750,
      alt: fr ? "Catalogue et commande sur mesure de NUBIA AURA" : "NUBIA AURA catalog and custom orders",
      type: fr ? "Commerce en ligne" : "E-commerce",
      summary: fr ? "La boutique propose un catalogue et des commandes sur mesure. L’API vérifie le panier et le stock avant de créer une commande." : "The storefront offers catalog and custom orders. The API checks cart data and availability before creating an order.",
      stack: ["React", "TypeScript", "Next.js"],
    },
    {
      title: "OMA Digital", repo: "OMADIGITAL", id: "inquiry",
      image: "oma-home.jpg", width: 1280, height: 800,
      alt: fr ? "Accueil et services d’OMA Digital" : "OMA Digital homepage and services",
      type: fr ? "Site de services" : "Service website",
      summary: fr ? "Le formulaire de contact vérifie les coordonnées et enregistre les demandes dans Supabase avant de déclencher les notifications." : "The contact form checks the visitor’s details and stores inquiries in Supabase before triggering notifications.",
      stack: ["Next.js", "TypeScript", "Supabase"],
      live: fr ? "https://www.omadigital.net/fr" : omadigitalUrl,
    },
    {
      title: "SOJIF Consulting", id: "sojif",
      image: fr ? "sojif-fr.jpg" : "sojif-en.jpg", width: 1280, height: 800,
      alt: fr ? "Accueil du cabinet SOJIF à Dakar et demande de diagnostic" : "SOJIF consulting services and assessment request in Dakar",
      type: fr ? "Site bilingue du cabinet" : "Bilingual consulting website",
      summary: fr ? "J’ai créé le site du cabinet SOJIF à Dakar. Il présente les services de comptabilité, de fiscalité, de droit des affaires, de RH et de digitalisation et permet de demander un diagnostic." : "I built the website for SOJIF in Dakar. Visitors can explore its accounting, tax, business law, HR and digital services and request an assessment.",
      stack: ["Next.js", "TypeScript", "FR / EN"],
      live: fr ? "https://www.sojifconsulting.com/fr" : "https://www.sojifconsulting.com/en",
    },
    {
      title: "SOJIF Compta", id: "sojif-compta",
      image: "sojif-compta.jpg", width: 1280, height: 800,
      alt: fr ? "Écran de connexion à l’espace comptable de SOJIF Consulting" : "Sign-in page for the SOJIF Consulting accounting workspace",
      type: fr ? "Application comptable interne" : "Internal accounting application",
      summary: fr ? "Pour ce même cabinet, j’ai développé une application de gestion des factures, des règlements en francs CFA et du suivi fiscal. L’accès est réservé à l’équipe de SOJIF Consulting." : "I also built SOJIF Consulting’s internal application for invoicing, tracking payments in CFA francs and following up on tax obligations. Access requires a staff account.",
      stack: ["SYSCOHADA", "FCFA"],
      live: "https://oma-compta.vercel.app/login",
      restricted: true,
    },
  ];
  return <div className="featured-projects">
    {projects.map(project => (
      <article className="feature-project" key={project.id}>
        <a className="project-media" href={project.live ?? "#checkout"}
          aria-label={project.title + " · " + (project.restricted
            ? (fr ? "Connexion" : "Sign in")
            : project.live ? (fr ? "Visiter le site" : "Visit website") : (fr ? "Étude de cas" : "Case study"))}>
          <Image src={`${basePath}/projects/${project.image}`} alt={project.alt}
            width={project.width} height={project.height} unoptimized />
        </a>
        <div className="feature-body">
          <p className="kicker">{project.type}</p>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <ul className="tags">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
          <div className="project-links">
            {project.repo && <a href={`#${project.id}`}>{fr ? "Simuler une requête" : "Simulate a request"} ↓</a>}
            {project.repo && <a href={`${githubUrl}/${project.repo}`}>GitHub <Arrow /></a>}
            {project.live && <a href={project.live}>{project.restricted ? (fr ? "Page de connexion" : "Sign-in page") : (fr ? "Visiter le site" : "Visit website")} <Arrow /></a>}
          </div>
        </div>
      </article>
    ))}
  </div>;
}
