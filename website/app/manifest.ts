import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#141011",
    description:
      "Multilingual AI voice agents for inbound and outbound business calls.",
    display: "standalone",
    icons: [
      {
        sizes: "512x512",
        src: "/icon.png",
        type: "image/png",
      },
      {
        sizes: "180x180",
        src: "/apple-icon.png",
        type: "image/png",
      },
    ],
    name: "Colozent — AI Voice Agents",
    short_name: "Colozent",
    start_url: "/",
    theme_color: "#d7141a",
  };
}
