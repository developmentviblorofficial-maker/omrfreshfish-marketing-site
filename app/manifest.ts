import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OMR Fresh Fish — Fresh Seafood Delivery in Chennai",
    short_name: "OMR Fresh Fish",
    description:
      "Order fresh sea fish, freshwater fish, prawns, crabs, squid, and ready-to-cook seafood delivered hygienically to your doorstep across Chennai's OMR region.",
    start_url: "/",
    display: "standalone",
    background_color: "#e8faee",
    theme_color: "#087443",
    lang: "en-IN",
    categories: ["food", "shopping"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

