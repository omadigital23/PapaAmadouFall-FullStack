import SupportAutomationDemo from "../../support-automation-demo/support-automation-demo";
import { siteUrl } from "../../data/config";

export const metadata = {
  title: "Tri des demandes de support | Papa Amadou Fall",
  description: "Prototype interactif de classement de demandes fictives avec révision humaine.",
  alternates: { canonical: siteUrl + "fr/support-automation-demo/" },
};

export default function Demo() {
  return <SupportAutomationDemo fr />;
}
