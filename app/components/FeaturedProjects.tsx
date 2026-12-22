import Image from "next/image";
import { basePath, githubUrl } from "../data/config";
import Arrow from "./Arrow";

export default function FeaturedProjects() {
  return (
    <div className="featured-projects">
      <article className="feature-project">
        <div className="project-media nubia-media">
          <Image
            src={`${basePath}/projects/nubia-home.webp`}
            alt="NUBIA AURA storefront with catalog and custom order options"
            width={1200}
            height={750}
            sizes="(max-width: 760px) 100vw, 50vw"
            unoptimized
          />
        </div>
        <div className="feature-body">
          <p className="kicker">Principal case study · Full Stack Engineer</p>
          <h3>NUBIA AURA</h3>
          <p className="project-summary">
            I built a checkout in English and French that connects stock reservations, payments and order history.
          </p>
          <ul className="project-points">
            <li>Show shoppers when an item is unavailable</li>
            <li>Recheck prices and stock on the server</li>
            <li>Send order updates after payment</li>
          </ul>
          <ol className="system-flow" aria-label="NUBIA AURA system flow">
            <li>React UI</li>
            <li>API rules</li>
            <li>Stock + data</li>
            <li>Order events</li>
          </ol>
          <div className="project-links">
            <a href="#system-case">Checkout case study ↓</a>
            <a href={`${githubUrl}/NUBIAAURA`}>
              Repository <Arrow />
            </a>
          </div>
        </div>
      </article>

      <article className="feature-project">
        <div className="project-media oma-media">
          <Image
            src={`${basePath}/projects/oma-home.jpg`}
            alt="OMA Digital homepage showing services and a free audit booking option"
            width={1280}
            height={800}
            sizes="(max-width: 760px) 100vw, 50vw"
            unoptimized
          />
        </div>
        <div className="feature-body">
          <p className="kicker">Production platform · Full Stack Developer</p>
          <h3>OMA Digital</h3>
          <p className="project-summary">
            I built a bilingual site where visitors can use an AI assistant to find a service and send an inquiry.
          </p>
          <ul className="project-points">
            <li>Built reusable Next.js pages and API routes</li>
            <li>Added input validation and rate limits to protect the API</li>
            <li>Tested with Vitest and Playwright and added offline access</li>
          </ul>
          <ol className="system-flow" aria-label="OMA Digital system flow">
            <li>Next.js UI</li>
            <li>API routes</li>
            <li>Supabase + AI</li>
            <li>Tests + deploy</li>
          </ol>
          <div className="project-links">
            <a href="https://www.omadigital.net/en">
              Live platform <Arrow />
            </a>
            <a href="https://github.com/omadigital23/OMADIGITAL">
              Repository <Arrow />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
