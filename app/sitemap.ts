import type { MetadataRoute } from "next";

const base = "https://maxy.lt";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/paslaugos", "/klientai", "/apie-mus", "/kontaktai", "/privatumas"];
  return pages.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: p === "/privatumas" ? "yearly" : "monthly",
    priority: p === "" ? 1 : p === "/privatumas" ? 0.2 : 0.8,
  }));
}
