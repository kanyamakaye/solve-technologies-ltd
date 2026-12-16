import type { MetadataRoute } from "next";
import { navigation } from "@/content/company";
import { services } from "@/content/services";
import { siteUrl } from "@/lib/config";
import { routes, serviceHref } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...navigation.map((n) => n.href),
    ...services.map((s) => serviceHref(s.slug)),
    routes.contact,
    routes.privacy,
  ];
  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
