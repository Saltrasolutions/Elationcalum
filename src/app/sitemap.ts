import type { MetadataRoute } from "next";
import { nav } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "localhost:3000"}`;
  return nav.map(({ href }) => ({ url: base + (href === "/" ? "" : href) }));
}
