import type { MetadataRoute } from "next";
import { site } from "../lib/site";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.fullName,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#EEF3F8",
    theme_color: "#1F2A44",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      
    ],
  };
}
