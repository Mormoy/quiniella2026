import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Quiniela Mundialera 2026",
    short_name: "Quiniela",
    description:
      "Compite con tus amigos en la Quiniela Mundialera del Mundial 2026. Predice, compite y gana.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#0A1428",
    theme_color: "#0A1428",
    orientation: "portrait",
    categories: ["sports", "games", "social"],
    lang: "es",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
