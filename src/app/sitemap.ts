import type { MetadataRoute } from "next";
import { config } from "@/config";
import { caseStudies } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...caseStudies.map(({ slug }) => `/work/${slug}`), "/simple"];
  return paths.map((path) => ({ url: new URL(path, config.siteUrl).href }));
}
