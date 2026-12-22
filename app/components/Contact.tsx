import { email, linkedinUrl, githubUrl, resumePath } from "../data/config";
import Arrow from "./Arrow";

export default function Contact({ fr }: { fr: boolean }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell contact-grid">
        <div>
          <p className="kicker">{fr ? "05 / CONTACT" : "05 / LET’S TALK"}</p>
          <h2 id="contact-title">{fr ? "Parlons de ton projet." : "Let’s talk about your product."}</h2>
        </div>
        <div className="contact-copy">
          <p>
            {fr ? "Je recherche un poste en développement full stack au Canada. Tu peux m’écrire en français ou en anglais." : "I’m looking for a full-stack role on a Canadian SaaS team. Feel free to reach out in English or French."}
          </p>
          <a className="email" href={`mailto:${email}`}>
            {email} <Arrow />
          </a>
          <div className="contact-links">
            <a href={linkedinUrl}>
              LinkedIn <Arrow />
            </a>
            <a href={githubUrl}>
              GitHub <Arrow />
            </a>
            <a href={resumePath} download>
              {fr ? "CV en anglais" : "Resume"} <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
