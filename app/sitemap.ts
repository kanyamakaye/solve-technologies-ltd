import type { MetadataRoute } from "next";
import { contactHref, navigation, siteUrl } from "@/lib/site";
import { serviceHref, services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...navigation.map((n) => n.href),
    ...services.map((s) => serviceHref(s.slug)),
    contactHref,
    "/privacy/",
  ];
  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
