import type { Metadata } from "next";
import SupportAutomationDemo from "./support-automation-demo";

export const metadata: Metadata = {
  alternates: { canonical: "/PapaAmadouFall-FullStack/support-automation-demo/" },
  title: "Clinical Support Automation Demo | Papa Amadou Fall",
  description:
    "Local keyword rules classify fictional support requests and suggest draft replies for human review.",
};

export default function SupportAutomationDemoPage() {
  return <SupportAutomationDemo />;
}
