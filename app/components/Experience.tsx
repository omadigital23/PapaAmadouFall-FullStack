export default function Experience({ fr }: { fr: boolean }) {
  const jobs = [
    ["OMA Digital", fr ? "Depuis 2015" : "2015 — Present",
      fr ? "Développement full stack indépendant à temps partiel" : "Part-time freelance full-stack development",
      fr ? "Interfaces React et Next.js, API, bases de données, automatisation avec n8n et déploiement cloud." : "React and Next.js interfaces, APIs, databases, n8n automation and cloud deployments."],
    ["Tim Hortons", fr ? "Depuis juin 2026" : "Jun 2026 — Present",
      fr ? "Service à la clientèle" : "Customer service team member",
      fr ? "Accueil et service à la clientèle au Canada." : "Customer service in Canada."],
    ["XCM Sourcing — Vidéotron", fr ? "Déc. 2020 — Juin 2026" : "Dec 2020 — Jun 2026",
      fr ? "Agent de support technique bilingue" : "Bilingual technical support representative",
      fr ? "Diagnostic, documentation des incidents, transfert aux équipes spécialisées et suivi en français et en anglais." : "Troubleshooting, incident documentation, escalation and follow-up in French and English."],
    ["Elimpech LTD", "2016 — 2020", fr ? "Gestionnaire de stock" : "Inventory Controller"],
    ["Nettransact", "2014 — 2016",
      fr ? "Développeur web à temps plein au Sénégal" : "Full-time web developer in Senegal",
      fr ? "Développement du site de commerce en ligne de l’entreprise." : "Development work on the company’s e-commerce website."],
  ];
  return (
    <div className="experience-layout">
      <div className="timeline">
        {jobs.map(([company, date, role, text]) => (
          <article key={company}>
            <p className="date">{date}</p>
            <div><h3>{company}</h3><p className="role">{role}</p></div>
            {text && <p>{text}</p>}
          </article>
        ))}
      </div>
      <aside className="background-card">
        <div>
          <p className="kicker">{fr ? "Formation" : "Education"}</p>
          <h3>{fr ? "Licence en informatique de gestion" : "Bachelor’s degree in Management Information Systems"}</h3>
          <p>{fr ? "Université de Thiès, Sénégal" : "University of Thiès, Senegal"}</p>
        </div>
        <div>
          <p className="kicker">{fr ? "Langues" : "Languages"}</p>
          <p>{fr ? "Français · TCF Canada, C1 en compréhension orale et écrite et en expression écrite, B2 en expression orale." : "French · TCF Canada, C1 in listening, reading and writing, B2 in speaking."}</p>
          <p>{fr ? "Anglais · Usage professionnel" : "English · Professional proficiency"}</p>
          <p>Wolof · {fr ? "Langue maternelle" : "Native"}</p>
        </div>
        <div>
          <p className="kicker">Canada</p>
          <p>{fr ? "Campbell River, Colombie-Britannique. Permis de travail lié à un employeur dans le cadre de Mobilité francophone." : "Campbell River, BC. Employer-specific work permit under the Francophone Mobility Program."}</p>
        </div>
      </aside>
    </div>
  );
}
