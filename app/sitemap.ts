import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing"].map((path) => ({ url: `https://saas.shlykoff.com${path}` }));
}
