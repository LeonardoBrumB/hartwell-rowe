import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [''].map((path) => ({ url: `https://hartwell-rowe-iota.vercel.app${path}` }));
}
