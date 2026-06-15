import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kmbusinesssolutions.vercel.app";

  const routes = [
    "",
    "/about",
    "/services",
    "/services/gst-registration",
    "/services/trade-licence",
    "/services/labour-licence",
    "/services/fssai-food-licence",
    "/services/digital-marketing",
    "/services/seo",
    "/services/google-business-profile",
    "/contact",
    "/faq",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/services/") ? 0.8 : 0.5,
  }));
}
