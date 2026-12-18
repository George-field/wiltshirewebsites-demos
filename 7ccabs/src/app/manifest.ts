import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "7C's Cabs",
    short_name: "7C's Cabs",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0c0b",
    theme_color: "#2b6e26",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
