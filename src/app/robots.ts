import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://hartwell-rowe-iota.vercel.app/sitemap.xml" };
}
