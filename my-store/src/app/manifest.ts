import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

// 📱 بيان التطبيق: اسم المنصة وألوانها وأيقوناتها (للهواتف ومحركات البحث)
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Landing pages for affiliate marketers`,
    short_name: SITE_NAME,
    description: "Premium landing pages for affiliate marketers: showcase your Amazon, Walmart and Target picks with reviews, collections and click analytics.",
    start_url: "/",
    display: "standalone",
    background_color: "#07090D",
    theme_color: "#07090D",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
