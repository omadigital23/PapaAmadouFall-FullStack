import { basePath } from "./config";

export const roleFit = [
  {
    number: "01",
    title: "Ship end to end",
    text: "Translate a requirement into UI, API, data model, deployment and maintenance decisions.",
    evidence: "NUBIA AURA + OMA Digital",
  },
  {
    number: "02",
    title: "Protect business logic",
    text: "Keep validation, authorization and data integrity at trusted server and database boundaries.",
    evidence: "REST APIs + SQL + RLS",
  },
  {
    number: "03",
    title: "Build polished interfaces",
    text: "Create responsive, bilingual and accessible flows with clear feedback and recovery states.",
    evidence: "React + TypeScript + Next.js",
  },
  {
    number: "04",
    title: "Own production issues",
    text: "Diagnose defects methodically, document findings and communicate clearly across technical and customer contexts.",
    evidence: "5+ years in technical support",
  },
] as const;

export const supportingProjects = (fr: boolean) => [
  {
    name: "SOJIF Consulting",
    label: fr ? "Site bilingue" : "Bilingual website",
    role: fr ? "Développeur web" : "Web developer",
    text: fr ? "J’ai créé le site du cabinet à Dakar. Les visiteurs peuvent consulter les services juridiques, fiscaux et RH et demander un diagnostic." : "I built the Dakar firm’s website. Visitors can explore legal, tax and HR services and request a consultation.",
    stack: "Next.js · TypeScript",
    live: fr ? "https://www.sojifconsulting.com/fr" : "https://www.sojifconsulting.com/en",
  },
  {
    name: fr ? "Laboratoire de support clinique" : "Clinical Support Automation Lab",
    label: fr ? "Démo interactive" : "Interactive product demo",
    role: fr ? "Automatisation du support" : "Support automation",
    text: fr ? "Des règles locales classent des demandes fictives et proposent une réponse à réviser." : "Local rules classify fictional tickets and suggest a response for human review.",
    stack: "React · TypeScript",
    live: `${basePath}/${fr ? "fr/" : ""}support-automation-demo/`,
  },
  {
    name: "SOJIF Compta",
    label: fr ? "Application privée" : "Private client product",
    role: fr ? "Développeur full stack" : "Full Stack Developer",
    text: fr ? "Espace de gestion comptable avec authentification, facturation et suivi des règlements." : "Authenticated SaaS workflows for structured accounting operations.",
    stack: "SYSCOHADA · CFA",
    live: "https://oma-compta.vercel.app/login",
  },
  {
    name: "Cloud Network Academy",
    label: fr ? "Plateforme de formation" : "Learning product",
    role: fr ? "Développeur full stack" : "Full Stack Developer",
    text: fr ? "Parcours bilingue de formation au cloud avec quiz et suivi de la progression." : "A bilingual cloud-learning experience with progress tracking, quizzes and responsive dashboard patterns.",
    stack: "React · Next.js · TypeScript",
    live: "https://cloud-cert.vercel.app/",
  },
  {
    name: fr ? "Déploiement de n8n" : "n8n Cloud Deployment",
    label: fr ? "Infrastructure" : "Infrastructure case",
    role: fr ? "Automatisation et cloud" : "Automation Builder / Cloud Operator",
    text: fr ? "Configuration de machines virtuelles Linux, DNS, Nginx, HTTPS et webhooks." : "Cloud VM provisioning, Linux configuration, DNS, Nginx, HTTPS, APIs, webhooks and deployment troubleshooting.",
    stack: "n8n · AWS · Google Cloud · Linux",
  },
  {
    name: "Python / Django",
    label: fr ? "Formation et projets" : "Academic + project-based",
    role: fr ? "Développement backend" : "Backend Developer",
    text: fr ? "Modèles, vues, formulaires, authentification, migrations et API REST." : "Models, views, forms, authentication, migrations, REST endpoints and database-backed business rules. Some client work is private.",
    stack: "Python · Django · SQL · REST",
  },
] as const;
