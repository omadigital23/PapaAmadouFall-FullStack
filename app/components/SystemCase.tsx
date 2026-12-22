"use client";

import { useState } from "react";
import { githubUrl } from "../data/config";

function scenarios(fr: boolean) {
  return [
    {
      id: "checkout",
      title: "NUBIA AURA",
      source: "NUBIAAURA/blob/main/app/api/checkout/create/route.ts",
      question: fr ? "La commande peut-elle être créée ?" : "Can the order be created?",
      steps: fr ? ["Authentification", "Validation du panier", "Contrôle du stock", "Création"] : ["Authentication", "Cart validation", "Stock check", "Creation"],
      cases: [
        [fr ? "Session absente" : "No session", 401, fr ? "Sans utilisateur authentifié, le serveur arrête la requête avant de vérifier le panier." : "Without an authenticated user, the server stops before validating the cart."],
        [fr ? "Panier invalide" : "Invalid cart", 400, fr ? "Le panier ne respecte pas le schéma attendu. Le contrôle du stock ne démarre pas." : "The cart fails schema validation. The stock check never runs."],
        [fr ? "Stock insuffisant" : "Out of stock", 400, fr ? "Le contrôle du stock échoue. La fonction de création de commande n’est pas appelée." : "The stock check fails, so the order creation function is never called."],
        [fr ? "Commande créée" : "Order created", 201, fr ? "La réponse contient le numéro, le montant et le statut de la commande. Ce statut HTTP ne confirme pas le paiement." : "The response contains the order ID, total and status. This HTTP status alone does not confirm payment."],
      ],
    },
    {
      id: "inquiry",
      title: "OMA Digital",
      source: "OMADIGITAL/blob/main/src/app/api/contact/route.ts",
      question: fr ? "Que devient la demande de contact ?" : "What happens to a contact request?",
      steps: fr ? ["Origine", "Fréquence", "Validation", "Enregistrement"] : ["Origin", "Rate limit", "Validation", "Storage"],
      cases: [
        [fr ? "Origine refusée" : "Rejected origin", 403, fr ? "La requête est refusée avant la lecture du formulaire." : "The request stops before the form is read."],
        [fr ? "Limite atteinte" : "Limit exceeded", 429, fr ? "La limite configurée est de cinq requêtes par adresse IP sur dix minutes. L’en-tête Retry-After indique le délai avant un nouvel essai." : "The configured limit is five requests per IP address in ten minutes. Retry-After tells the client how long to wait."],
        [fr ? "Courriel invalide" : "Invalid email", 400, fr ? "La validation échoue avant l’écriture dans la table leads." : "Validation fails before a record can be written to the leads table."],
        [fr ? "Demande enregistrée" : "Inquiry saved", 200, fr ? "Après l’écriture dans Supabase, le serveur tente les notifications. La réponse ne garantit pas la réception du courriel." : "After saving the inquiry in Supabase, the server attempts notifications. The response does not guarantee email delivery."],
      ],
    },
  ] as const;
}

function Trace({ study, fr }: { study: ReturnType<typeof scenarios>[number]; fr: boolean }) {
  const [selected, select] = useState(2);
  const [, status, explanation] = study.cases[selected];
  return (
    <article className="trace" id={study.id}>
      <p className="kicker">{study.title}</p>
      <h3>{study.question}</h3>
      <div role="group" aria-label={study.title} className="choices">
        {study.cases.map(([label], i) => (
          <button key={label} type="button" aria-pressed={selected === i} onClick={() => select(i)}>{label}</button>
        ))}
      </div>
      <ol className="path">
        {study.steps.map((step, i) => (
          <li key={step} aria-current={i === selected ? "step" : undefined} className={i <= selected ? "visited" : ""}>
            <span>{i < selected ? "✓" : i + 1}</span>{step}
          </li>
        ))}
      </ol>
      <div className="outcome" aria-live="polite" aria-atomic="true">
        <strong>HTTP {status}</strong>
        <p>{explanation}</p>
      </div>
      <a href={`${githubUrl}/${study.source}`}>{fr ? "Voir la route API sur GitHub" : "View API route on GitHub"} ↗</a>
    </article>
  );
}

export default function SystemCase({ fr }: { fr: boolean }) {
  return <div className="traces">{scenarios(fr).map(study => <Trace key={study.id} study={study} fr={fr} />)}</div>;
}
