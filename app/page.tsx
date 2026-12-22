import Portfolio from "./components/Portfolio";
import { siteUrl } from "./data/config";

const title = "Papa Amadou Fall | Full Stack Developer";
const description = "Web projects, automation and bilingual technical support in Campbell River, British Columbia.";
const url = siteUrl + "";
export const metadata = {
  title, description,
  alternates: { canonical: url, languages: { "fr-CA": siteUrl + "fr/", "en-CA": siteUrl } },
  openGraph: { title, description, url, locale: "en_CA" },
  twitter: { title, description },
};

export default function Home() {
  return <Portfolio fr={false} />;
}
