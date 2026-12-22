import { skillGroups } from "../data/skills";

const labels = {
  Frontend: "Interfaces", Backend: "Serveur", Data: "Données",
  "Cloud & delivery": "Cloud et déploiement", "Quality & automation": "Qualité et automatisation",
};

const icons = {
  Frontend: "M2 4h20v16H2z M2 9h20 M6 13l-2 2 2 2 M17 13l2 2-2 2 M13 12l-2 6",
  Backend: "M3 3h18v7H3z M3 14h18v7H3z M7 6.5h2 M7 17.5h2",
  Data: "M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0v12a9 3.5 0 0 0 18 0V6 M3 12a9 3.5 0 0 0 18 0",
  "Cloud & delivery": "M6 18a4.5 4.5 0 0 1-1-9 7 7 0 0 1 13.6 1 4 4 0 0 1-.6 8 M12 21V11m-4 4 4-4 4 4",
  "Quality & automation": "M4 4h16v16H4z M8 12l3 3 6-7",
};

export default function StackGrid({ fr }: { fr: boolean }) {
  return (
    <div className="stack-grid">
      {skillGroups.map(([title, text]) => (
        <article className="stack-card" key={title}>
          <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
            <path d={icons[title]} />
          </svg>
          <h3>{fr ? labels[title] : title}</h3>
          <p>{text}</p>
        </article>
      ))}
      <article className="stack-card help-desk">
        <h3>{fr ? "Assistance informatique (help desk)" : "IT support and help desk"}</h3>
        <p>{fr
          ? "Support bilingue, diagnostic à distance, suivi des tickets et transfert des incidents. Zendesk, Windows, Microsoft 365 (Outlook, Teams, OneDrive, SharePoint), bases d’Active Directory et de Microsoft Entra ID."
          : "Bilingual support, remote troubleshooting, ticket tracking and escalation. Zendesk, Windows, Microsoft 365 (Outlook, Teams, OneDrive, SharePoint), Active Directory and Microsoft Entra ID fundamentals."}</p>
        <a className="text-link" href="https://omadigital23.github.io/PapaAmadouFall/">
          {fr ? "Portfolio de support (EN)" : "Help desk portfolio"} ↗
        </a>
      </article>
      <article className="learning-card">
        <p className="kicker">{fr ? "En apprentissage" : "Currently learning"}</p>
        <h3>Kubernetes · Terraform · CircleCI</h3>

      </article>
    </div>
  );
}
