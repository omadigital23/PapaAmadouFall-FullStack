import { basePath } from "./data/config";

export default function NotFound() {
  return <main className="not-found">
    <h1>404</h1>
    <p>Page not found · <span lang="fr">Page introuvable</span></p>
    <a className="button primary" href={`${basePath}/`}>English</a>{" "}
    <a className="button secondary" href={`${basePath}/fr/`} lang="fr">Français</a>
  </main>;
}
