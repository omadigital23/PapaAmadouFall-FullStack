import Image from "next/image";
import { basePath, resumePath, email, githubUrl } from "../data/config";
import Arrow from "./Arrow";

export default function Hero() {
  return (
    <section id="top" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="identity">
          <Image className="portrait" src={`${basePath}/assets/papa-amadou-fall.jpg`}
            width={88} height={88} alt="" unoptimized loading="eager" />
          <div>
            <p className="hero-name">Papa Amadou Fall</p>
            <p className="eyebrow">Full Stack Engineer · <span className="whitespace-nowrap">Campbell River, BC</span></p>
          </div>
        </div>
        <h1 id="hero-title">
          I build full-stack applications that solve real business problems.
        </h1>
        <p className="hero-lede">
          Over five years in technical support taught me to ask what went wrong
          for the person using the software. Today I bring that perspective
          to React and TypeScript interfaces, Python APIs and cloud deployments.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            View projects <Arrow />
          </a>
          <a className="button secondary" href={resumePath} download>
            Download Resume <Arrow />
          </a>
          <a className="text-link" href={`mailto:${email}`}>Contact me</a>
        </div>
      </div>

      <aside className="role-card" aria-label="Profile highlights">
        <div className="role-card-status">
          <span className="status-dot" /> Open to Canadian SaaS teams
        </div>
        <p className="role-card-label">At a glance</p>
        <ul>
          <li><span>2</span><b>Bilingual products with public code</b></li>
          <li><span>5+ years</span><b>Technical support at Videotron via XCM</b></li>
          <li><span>FR / EN</span><b>Customer support in both languages</b></li>
        </ul>
        <a href={githubUrl}>Explore my GitHub <Arrow /></a>
      </aside>
    </section>
  );
}
