import type { MetadataRoute } from "next";
import { plan } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return plan();
}
