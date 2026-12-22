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
  ];
  return <div className="featured-projects">
    {projects.map(project => (
      <article className="feature-project" key={project.id}>
        <div className="project-media">
          <Image src={`${basePath}/projects/${project.image}`} alt={project.alt}
            width={project.width} height={project.height} unoptimized />
        </div>
        <div className="feature-body">
          <p className="kicker">{project.type}</p>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <ul className="tags">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
          <div className="project-links">
            <a href={`#${project.id}`}>{fr ? "Simuler une requête" : "Simulate a request"} ↓</a>
            <a href={`${githubUrl}/${project.repo}`}>GitHub <Arrow /></a>
            {project.live && <a href={project.live}>{fr ? "Site" : "Website"} <Arrow /></a>}
          </div>
        </div>
      </article>
    ))}
  </div>;
}
