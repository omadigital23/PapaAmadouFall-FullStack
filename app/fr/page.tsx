import Portfolio from "../components/Portfolio";
import { siteUrl } from "../data/config";

const title = "Papa Amadou Fall | Développeur full stack";
const description = "Projets web, automatisation et support technique bilingue à Campbell River, en Colombie-Britannique.";
const url = siteUrl + "fr/";
export const metadata = {
  title, description,
  alternates: { canonical: url, languages: { "fr-CA": siteUrl + "fr/", "en-CA": siteUrl } },
  openGraph: { title, description, url, locale: "fr_CA" },
  twitter: { title, description },
};

export default function Home() {
  return <Portfolio fr={true} />;
}
