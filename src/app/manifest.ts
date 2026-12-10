import type { MetadataRoute } from "next";
import tokens from "@brand/tokens/tokens.json";
import { homeContent } from "@/presentation/components/home/home-content";

/** Manifiesto web: nombre, íconos y color de la barra del navegador en Android. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sunrise Taquitos",
    short_name: "Sunrise",
    description: homeContent.en.homeUi.metaDescription,
    start_url: "/",
    display: "browser",
    background_color: tokens.color.white.hex,
    theme_color: tokens.color.crimson.hex,
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "504x504" },
    ],
  };
}
