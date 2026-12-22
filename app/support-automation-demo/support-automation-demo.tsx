"use client";

import { useState } from "react";
import styles from "./support-automation-demo.module.css";

const basePath = "/PapaAmadouFall-FullStack";

type Priority = "Critical" | "High" | "Normal" | "Low";
type Category =
  | "Access & identity"
  | "Clinical workflow"
  | "Billing"
  | "Integration"
  | "General guidance";

type TicketAnalysis = {
  category: Category;
  priority: Priority;
  intent: string;
  route: string;
  sla: string;
  knowledge: string;
  flags: string[];
  steps: string[];
  draft: string;
};

const examples = (fr: boolean) => [
  {
    label: fr ? "Accès bloqué" : "Access outage",
    channel: fr ? "Téléphone" : "Phone",
    text: fr ? "Trois membres de la clinique ne peuvent plus ouvrir les dossiers patients après une réinitialisation du mot de passe. Les rendez-vous commencent dans 20 minutes et tous les postes sont touchés." : "Three clinicians at our clinic cannot open patient charts after a password reset. Appointments begin in 20 minutes and the issue affects every workstation.",
  },
  {
    label: fr ? "Liaison laboratoire" : "Lab integration",
    channel: fr ? "Courriel" : "Email",
    text: fr ? "Les résultats du laboratoire ne s’affichent plus depuis 8 h. Toute la clinique est touchée, mais les autres fonctions restent disponibles." : "Lab results have not appeared in the clinical platform since 8:00 AM. The problem seems to affect the whole clinic, but other parts of the application are working.",
  },
  {
    label: fr ? "Facturation" : "Billing question",
    channel: fr ? "Clavardage" : "Chat",
    text: fr ? "Notre abonnement mensuel apparaît deux fois sur la facture. Pouvez-vous vérifier ce double prélèvement et expliquer la suite ?" : "Our latest invoice appears to include the monthly subscription twice. Could someone review the duplicate charge and explain the next steps?",
  },
  {
    label: fr ? "Configuration" : "Workflow guidance",
    channel: fr ? "Clavardage" : "Chat",
    text: fr ? "Comment modifier l’heure des rappels de rendez-vous ? Ce n’est pas urgent, mais je souhaite le faire avant la semaine prochaine." : "How can I change the default time used for appointment reminders? This is not urgent, but I would like to update it before next week.",
  },
] as const;

const priorityRank: Record<Priority, number> = {
  Critical: 4,
  High: 3,
  Normal: 2,
  Low: 1,
};

function includesAny(text: string, terms: string[]) {
  return terms.some((term) => text.includes(term));
}

function buildAnalysis(ticket: string, fr: boolean): TicketAnalysis {
  const normalized = ticket.toLowerCase();

  let category: Category = "General guidance";

  if (
    includesAny(normalized, [
      "mot de passe", "accès", "connexion", "identité", "authentification",
      "password",
      "log in",
      "login",
      "locked",
      "access",
      "identity",
      "authentication",
    ])
  ) {
    category = "Access & identity";
  } else if (
    /\b(api|lab)\b/.test(normalized) || includesAny(normalized, [
      "intégration", "résultat", "laboratoire", "labo",
      "integration",
      "sync",
      "interface",
      "results",
    ])
  ) {
    category = "Integration";
  } else if (
    includesAny(normalized, [
      "factur", "paiement", "abonnement", "rembours",
      "invoice",
      "charge",
      "billing",
      "payment",
      "subscription",
      "refund",
    ])
  ) {
    category = "Billing";
  } else if (
    includesAny(normalized, [
      "rendez-vous", "clinique", "rappel", "dossier",
      "chart",
      "appointment",
      "reminder",
      "clinical",
      "prescription",
      "patient",
    ])
  ) {
    category = "Clinical workflow";
  }

  let priority: Priority = "Normal";
  if (
    includesAny(normalized, [
      "tous les postes", "toute la clinique", "panne", "tous les utilisateurs",
      "cannot open patient",
      "every workstation",
      "whole clinic",
      "all users",
      "outage",
      "down",
      "appointments begin",
      "patient safety",
    ])
  ) {
    priority = "Critical";
  } else if (
    /(?:^|\s)urgent(e)?\b/.test(normalized.replace(/not urgent|pas urgent|non urgent/g, "")) || includesAny(normalized, [
      "plusieurs utilisateurs", "double prélèvement",
      "multiple users",
      "since 8:00",
      "not appeared",
      "duplicate charge",
    ])
  ) {
    priority = "High";
  } else if (includesAny(normalized, ["pas urgent", "non urgent", "semaine prochaine", "comment ", "not urgent", "next week", "how can i"])) {
    priority = "Low";
  }

  const containsSensitiveContext = includesAny(normalized, [
    "patient",
    "chart",
    "clinical",
    "prescription",
    "résultat", "clinique", "dossier", "lab result",
  ]);

  const flags = [
    ...(containsSensitiveContext
      ? [(fr ? "Données de santé possibles, utiliser les systèmes approuvés" : "Potential health information: use approved systems only")]
      : []),
    ...(priorityRank[priority] >= 3
      ? [(fr ? "Validation humaine avant toute action destinée au client" : "Human review required before any customer-facing action")]
      : []),
    ...(category === "Access & identity"
      ? [(fr ? "Vérifier l’identité avant toute modification" : "Verify requester identity before account changes")]
      : []),
  ];

  const categoryDetails: Record<
    Category,
    Pick<TicketAnalysis, "intent" | "route" | "knowledge" | "steps" | "draft">
  > = {
    "Access & identity": {
      intent: fr ? "Rétablir l’accès après vérification de l’identité" : "Restore authorized access without bypassing identity controls",
      route: fr ? "Gestion des accès · Niveau 2" : "Identity support · Tier 2 on-call",
      knowledge: fr ? "KB-104 · Récupération des accès et vérification des postes" : "KB-104 · Secure access recovery and clinic-wide access checks",
      steps: [
        fr ? "Vérifier l’identité du demandeur selon la procédure prévue" : "Confirm the requester through the approved verification workflow",
        fr ? "Vérifier l’état du service et le nombre de personnes touchées" : "Check service health and the scope of affected users",
        fr ? "Distinguer un problème de compte d’une panne générale" : "Separate account recovery from a possible clinic-wide incident",
        fr ? "Transmettre les horaires, les rôles touchés et les résultats du diagnostic" : "Escalate with timestamps, affected roles and troubleshooting evidence",
      ],
      draft:
        fr ? "Bonjour, je vais vérifier votre identité avant toute modification de compte, puis déterminer si le problème concerne aussi d’autres postes. Je vous tiendrai au courant du suivi avec l’équipe des accès." : "Hello, thank you for reporting this. I understand that several clinicians cannot access patient charts shortly before scheduled appointments. I am treating this as a high-impact access issue. Before making any account changes, I will complete the approved identity-verification step and check whether a broader service incident is active. I will keep you updated while the issue is escalated to our identity support team.",
    },
    Integration: {
      intent: fr ? "Déterminer si le retard est local ou général" : "Determine whether delayed clinical data is local or systemic",
      route: fr ? "Intégrations · Analyse d’incident" : "Integrations support · Incident review",
      knowledge: fr ? "KB-227 · Retards de transmission et état des interfaces" : "KB-227 · Delayed inbound results and interface health",
      steps: [
        fr ? "Identifier le système source et l’heure du dernier résultat reçu" : "Confirm the source system and the timestamp of the last received result",
        fr ? "Vérifier les intégrations et les avis d’incident" : "Check integration health and current incident notices",
        fr ? "Collecter uniquement les identifiants non sensibles autorisés" : "Collect non-sensitive identifiers approved for troubleshooting",
        fr ? "Signaler les retards généralisés et résumer leur impact" : "Escalate systemic delays with a concise impact summary",
      ],
      draft:
        fr ? "Bonjour, je vais vérifier l’état de l’intégration et l’heure de la dernière transmission. Merci de ne pas envoyer de données de patients ici. Je vous indiquerai le canal sécurisé si nécessaire." : "Hello, thank you for the detailed report. I understand that lab results have been delayed since this morning while the rest of the platform remains available. I will first check the integration status and current incident notices, then confirm the last successful transmission time. Please avoid sending patient details in this channel; I will provide the approved secure method if additional identifiers are required.",
    },
    Billing: {
      intent: fr ? "Vérifier un éventuel double prélèvement" : "Validate a suspected duplicate charge and explain the review process",
      route: fr ? "Service de facturation" : "Billing operations",
      knowledge: fr ? "KB-318 · Contrôle des factures et des doublons" : "KB-318 · Subscription invoice review and duplicate-charge workflow",
      steps: [
        fr ? "Vérifier l’organisation et la facture" : "Verify the organization and invoice through the approved workflow",
        fr ? "Comparer les lignes avec l’abonnement actif" : "Compare invoice line items with the active subscription",
        fr ? "Ouvrir un dossier sans promettre de remboursement" : "Open a billing review without promising an unapproved refund",
        fr ? "Communiquer la référence du dossier et la prochaine étape" : "Give the customer a reference number and documented next step",
      ],
      draft:
        fr ? "Bonjour, je vais comparer les lignes de votre facture avec votre abonnement. Après vérification du compte, je vous communiquerai la référence du dossier et la prochaine étape." : "Hello, thank you for bringing this invoice concern to our attention. I understand that the monthly subscription may have been charged twice. I will review the invoice line items against the active subscription and open a billing investigation if a duplicate is confirmed. I will provide a case reference and the next step after the review; I will not make any billing change until the account has been verified.",
    },
    "Clinical workflow": {
      intent: fr ? "Accompagner un changement de configuration" : "Guide the user through a configuration change safely",
      route: fr ? "Support applicatif" : "Workflow support",
      knowledge: fr ? "KB-412 · Configuration des rappels de rendez-vous" : "KB-412 · Appointment reminder configuration",
      steps: [
        fr ? "Vérifier le besoin et les droits de la personne" : "Confirm the requested workflow and user permission level",
        fr ? "Consulter la procédure à jour" : "Retrieve the current configuration procedure",
        fr ? "Expliquer les conséquences de la modification" : "Explain the change and its scope before applying it",
        fr ? "Vérifier le résultat et proposer une méthode de retour en arrière" : "Confirm the expected result and offer a rollback path",
      ],
      draft:
        fr ? "Bonjour, je vais vérifier vos droits et déterminer si la modification des rappels concerne une personne ou toute la clinique. Nous pourrons ensuite vérifier le résultat ensemble." : "Hello, I can help you review the appointment-reminder setting. Before changing it, I will confirm your permission level and whether the update should apply to one provider or the entire practice. I will then guide you through the approved configuration steps and help you verify the result.",
    },
    "General guidance": {
      intent: fr ? "Préciser la demande et identifier le service concerné" : "Clarify the request and route it efficiently",
      route: fr ? "Support général" : "General support queue",
      knowledge: fr ? "Documentation · Précisions requises" : "KB search · More context required",
      steps: [
        fr ? "Résumer le problème signalé" : "Acknowledge the request and summarize the known issue",
        fr ? "Préciser la fonctionnalité concernée" : "Ask one focused question to identify the affected workflow",
        fr ? "Consulter la documentation pertinente" : "Search approved documentation using the clarified intent",
        fr ? "Répondre ou transmettre le contexte au bon service" : "Resolve or route with all relevant context attached",
      ],
      draft:
        fr ? "Bonjour, pouvez-vous préciser la fonctionnalité utilisée, le résultat attendu et le message affiché ? Merci de ne transmettre aucune information sur les patients." : "Hello, thank you for contacting support. I want to make sure I understand the issue correctly before suggesting a solution. Could you confirm which part of the platform you are using, what you expected to happen, and the message you currently see? Please do not include patient information in your reply.",
    },
  };

  const details = categoryDetails[category];
  const sla =
    priority === "Critical"
      ? (fr ? "Accusé immédiat · Examen sous 15 min" : "Immediate acknowledgement · 15 min review")
      : priority === "High"
        ? (fr ? "Accusé sous 15 min · Examen sous 1 h" : "15 min acknowledgement · 1 hr review")
        : priority === "Normal"
          ? (fr ? "Accusé sous 4 h ouvrées" : "4 business hr acknowledgement")
          : (fr ? "Accusé sous un jour ouvré" : "1 business day acknowledgement");

  return {
    category,
    priority,
    sla,
    flags,
    ...details,
  };
}

function Icon({ name }: { name: "spark" | "shield" | "route" | "check" }) {
  const paths = {
    spark: <path d="m12 2 1.6 5.2L19 9l-5.4 1.8L12 16l-1.6-5.2L5 9l5.4-1.8L12 2Zm7 12 .8 2.4L22 17l-2.2.6L19 20l-.8-2.4L16 17l2.2-.6L19 14Z" />,
    shield: <path d="M12 2 4.5 5v5.7c0 4.8 3.2 9.2 7.5 10.6 4.3-1.4 7.5-5.8 7.5-10.6V5L12 2Zm-1 13-3-3 1.4-1.4 1.6 1.6 3.8-3.8 1.4 1.4L11 15Z" />,
    route: <path d="M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm12 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM6 9v2a6 6 0 0 0 6 6h3m0 0-2.5-2.5M15 17l-2.5 2.5" />,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

const translations = {
  "Access & identity": "Accès et identité", "Clinical workflow": "Processus clinique",
  Billing: "Facturation", Integration: "Intégration", "General guidance": "Aide générale",
  Normal: "Normale", Low: "Faible", Critical: "Critique", High: "Élevée",
  Waiting: "En attente", Reviewed: "Révisé", Escalated: "Transmis",
};

export default function SupportAutomationDemo({ fr = false }: { fr?: boolean }) {
  const samples = examples(fr);
  const home = basePath + (fr ? "/fr/" : "/");
  const [ticket, setTicket] = useState<string>(samples[0].text);
  const [channel, setChannel] = useState<string>(samples[0].channel);
  const [analysis, setAnalysis] = useState<TicketAnalysis | null>(null);
  const [reviewState, setReviewState] = useState<"Waiting" | "Reviewed" | "Escalated">("Waiting");
  const [activity, setActivity] = useState<string[]>([
    fr ? "Démo prête sans données client ou patient" : "Demo ready — no customer or patient data loaded",
  ]);

  const ticketLength = ticket.trim().length;
  const canAnalyze = ticketLength >= 20;

  function loadSample(index: number) {
    const sample = samples[index];
    setTicket(sample.text);
    setChannel(sample.channel);
    setAnalysis(null);
    setReviewState("Waiting");
    setActivity((items) => [fr ? `Exemple chargé · ${sample.label}` : `Loaded fictional sample: ${sample.label}`, ...items].slice(0, 5));
  }

  function analyzeTicket() {
    if (!canAnalyze) return;
    const nextAnalysis = buildAnalysis(ticket, fr);
    setAnalysis(nextAnalysis);
    setReviewState("Waiting");
    setActivity((items) => [
      fr ? `Priorité · ${translations[nextAnalysis.priority]} · ${nextAnalysis.route}` : `${nextAnalysis.priority} priority · routed to ${nextAnalysis.route}`,
      ...items,
    ].slice(0, 5));
  }

  function updateReview(next: "Reviewed" | "Escalated") {
    if (!analysis) return;
    setReviewState(next);
    setActivity((items) => [
      next === "Reviewed"
        ? fr ? "Brouillon prêt à réviser, aucun envoi" : "Draft marked ready for agent editing — nothing sent"
        : fr ? `Dossier transmis à ${analysis.route}` : `Case escalated to ${analysis.route}`,
      ...items,
    ].slice(0, 5));
  }

  return (
    <main lang={fr ? "fr-CA" : "en-CA"} className={styles.appShell}>
      <header className={styles.topbar}>
        <a className={styles.brand} href={home} aria-label={fr ? "Retour au portfolio de Papa Amadou Fall" : "Return to Papa Amadou Fall portfolio"}>
          PAF<span>·</span>LAB
        </a>
        <a href={`${basePath}/${fr ? "" : "fr/"}support-automation-demo/`} lang={fr ? "en" : "fr"}>{fr ? "EN" : "FR"}</a>
        <a className={styles.backLink} href={home}>
          {fr ? "Retour au portfolio ↗" : "Back to portfolio ↗"}
        </a>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{fr ? "Automatisation du support clinique · Prototype interactif" : "Clinical support automation · Interactive prototype"}</p>
          <h1>{fr ? "Tri des demandes de support" : "Support ticket triage"}</h1>
          <p className={styles.heroCopy}>
            {fr ? "Essaie une demande fictive. Des règles par mots-clés proposent une catégorie, un délai indicatif et un brouillon à réviser." : "Try a fictional ticket. Keyword rules select a category, a sample response time and a draft for an agent to review."}
          </p>
        </div>
        <aside className={styles.safetyCard}>
          <Icon name="shield" />
          <div>
            <strong>{fr ? "Traitement local" : "Privacy by design"}</strong>
            <p>{fr ? "Données fictives uniquement. Aucun appel API, modèle d’IA, stockage ou envoi des demandes." : "Fictional data only. No API calls, model inference, storage or transmission."}</p>
          </div>
        </aside>
      </section>

      <section className={styles.workspace}>
        <div className={styles.inputColumn}>
          <div className={styles.panelHeading}>
            <div>
              <p>{fr ? "01 · Réception" : "01 · Intake"}</p>
              <h2>{fr ? "Demande du client" : "Customer signal"}</h2>
            </div>
            <span className={styles.channel}>{channel}</span>
          </div>

          <div className={styles.sampleGrid} aria-label={fr ? "Exemples fictifs" : "Fictional ticket examples"}>
            {samples.map((sample, index) => (
              <button key={sample.label} type="button" onClick={() => loadSample(index)}>
                <span>0{index + 1}</span>
                {sample.label}
              </button>
            ))}
          </div>

          <label className={styles.ticketField}>
            <span>{fr ? "Texte fictif de la demande" : "Fictional ticket text"}</span>
            <textarea
              value={ticket}
              onChange={(event) => {
                setTicket(event.target.value);
                setAnalysis(null);
                setReviewState("Waiting");
              }}
              rows={9}
              spellCheck="true"
            />
          </label>

          <div className={styles.inputFooter}>
            <span>{ticketLength} {fr ? "caractères · traitement local" : "characters · local processing"}</span>
            <button type="button" disabled={!canAnalyze} onClick={analyzeTicket}>
              <Icon name="spark" /> {fr ? "Analyser" : "Analyze ticket"}
            </button>
          </div>

          <div className={styles.flowCard}>
            <p>{fr ? "Étapes du traitement" : "Automation boundary"}</p>
            <ol>
              <li><span>1</span>{fr ? "Classer" : "Classify"}</li>
              <li><span>2</span>{fr ? "Consulter" : "Retrieve"}</li>
              <li><span>3</span>{fr ? "Rédiger" : "Draft"}</li>
              <li><span>4</span>{fr ? "Révision humaine" : "Human review"}</li>
            </ol>
          </div>
        </div>

        <div className={styles.outputColumn}>
          <div className={styles.panelHeading}>
            <div>
              <p>{fr ? "02 · Aide à la décision" : "02 · Decision support"}</p>
              <h2>{fr ? "Espace de travail" : "Agent workspace"}</h2>
            </div>
            <span className={`${styles.reviewBadge} ${styles[reviewState.toLowerCase()]}`}>
              {fr ? translations[reviewState] : reviewState}
            </span>
          </div>

          {!analysis ? (
            <div className={styles.emptyState}>
              <Icon name="route" />
              <h3>{fr ? "En attente d’une demande" : "Ready for a support signal"}</h3>
              <p>{fr ? "Choisis un exemple ou saisis une demande fictive, puis lance l’analyse locale." : "Choose a fictional example or enter your own synthetic ticket, then run the local triage flow."}</p>
            </div>
          ) : (
            <div className={styles.results} aria-live="polite">
              <div className={styles.resultSummary}>
                <div>
                  <span>{fr ? "Catégorie" : "Category"}</span>
                  <strong>{fr ? translations[analysis.category] : analysis.category}</strong>
                </div>
                <div>
                  <span>{fr ? "Priorité" : "Priority"}</span>
                  <strong className={styles[`priority${analysis.priority}`]}>{fr ? translations[analysis.priority] : analysis.priority}</strong>
                </div>

              </div>

              <article className={styles.intentCard}>
                <p>{fr ? "Besoin détecté" : "Detected intent"}</p>
                <h3>{analysis.intent}</h3>
                <dl>
                  <div><dt>{fr ? "Service" : "Route"}</dt><dd>{analysis.route}</dd></div>
                  <div><dt>{fr ? "Délai fictif" : "SLA target"}</dt><dd>{analysis.sla}</dd></div>
                  <div><dt>{fr ? "Référence" : "Knowledge"}</dt><dd>{analysis.knowledge}</dd></div>
                </dl>
              </article>

              {analysis.flags.length > 0 && (
                <article className={styles.guardrailCard}>
                  <div><Icon name="shield" /><strong>{fr ? "Points de vigilance" : "Guardrails triggered"}</strong></div>
                  <ul>
                    {analysis.flags.map((flag) => <li key={flag}>{flag}</li>)}
                  </ul>
                </article>
              )}

              <article className={styles.stepsCard}>
                <p>{fr ? "Vérifications proposées" : "Recommended investigation"}</p>
                <ol>
                  {analysis.steps.map((step, index) => (
                    <li key={step}><span>0{index + 1}</span>{step}</li>
                  ))}
                </ol>
              </article>

              <article className={styles.draftCard}>
                <div>
                  <p>{fr ? "Réponse proposée" : "Suggested response"}</p>
                  <span>{fr ? "Révision humaine requise" : "Requires human editing"}</span>
                </div>
                <blockquote>{analysis.draft}</blockquote>
                <div className={styles.reviewActions}>
                  <button type="button" onClick={() => updateReview("Reviewed")}>
                    <Icon name="check" /> {fr ? "Valider la révision" : "Mark reviewed"}
                  </button>
                  <button type="button" onClick={() => updateReview("Escalated")}>
                    {fr ? "Transmettre ↗" : "Escalate case ↗"}
                  </button>
                </div>
                <small>{fr ? "Cette démonstration n’envoie aucun message." : "No message is sent from this demonstration."}</small>
              </article>
            </div>
          )}
        </div>
      </section>

      <section className={styles.bottomGrid}>
        <article className={styles.activityCard}>
          <div className={styles.panelHeading}>
            <div><p>{fr ? "03 · Suivi" : "03 · Auditability"}</p><h2>{fr ? "Historique" : "Activity log"}</h2></div>
          </div>
          <ul>
            {activity.map((item, index) => (
              <li key={`${item}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>
            ))}
          </ul>
        </article>

        <article className={styles.architectureCard}>
          <p>{fr ? "Architecture du prototype" : "Prototype architecture"}</p>
          <h2>{fr ? "Fonctionnement des règles" : "How the rules work"}</h2>
          <div>
            <span>{fr ? "État React" : "React state"}</span>
            <span>{fr ? "Règles typées" : "Typed rules"}</span>
            <span>{fr ? "Données locales" : "Local-only data"}</span>
            <span>{fr ? "Contrôle humain" : "Human control"}</span>
          </div>
          <p className={styles.architectureNote}>
            {fr ? "Une version de production nécessiterait des API authentifiées, une base documentaire validée, un journal d’audit, des droits par rôle et une supervision des intégrations." : "A production version would add authenticated APIs, an approved knowledge base, audit storage, role-based access and monitored integrations."}
          </p>
        </article>
      </section>

      <footer className={styles.footer}>
        <p>{fr ? "Conception et développement par Papa Amadou Fall · Support technique et automatisation" : "Designed and built by Papa Amadou Fall · Technical support × automation"}</p>
        <p>{fr ? "Prototype pédagogique sans affiliation à un établissement de santé" : "Educational prototype · Not affiliated with any healthcare provider"}</p>
      </footer>
    </main>
  );
}
