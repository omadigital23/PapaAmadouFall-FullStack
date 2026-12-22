import type { MetadataRoute } from "next";
import { siteUrl } from "./data/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "fr/", "support-automation-demo/", "fr/support-automation-demo/"].map(path => ({ url: siteUrl + path }));
}
