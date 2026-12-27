import React from "react";

const BASE_URL = "https://www.omrfreshfish.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/#localbusiness`,
  name: "OMR Fresh Fish",
  description:
    "Fresh fish and seafood delivery service in Chennai's OMR region. Hygienically cleaned and carefully packed sea fish, freshwater fish, prawns, crabs, squid, and ready-to-cook cuts delivered to your doorstep.",
  url: BASE_URL,
  image: [
    `${BASE_URL}/images/hero-seafood.jpg`,
    `${BASE_URL}/images/cat-sea-fish.jpg`,
    `${BASE_URL}/images/cat-prawns.jpg`,
  ],
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: [
    "OMR (Old Mahabalipuram Road), Chennai",
    "Perungudi, Chennai",
    "Thoraipakkam, Chennai",
    "Karapakkam, Chennai",
    "Sholinganallur, Chennai",
    "Navalur, Chennai",
    "Siruseri, Chennai",
    "Padur, Chennai",
    "Kelambakkam, Chennai",
  ],
  // Add telephone, email, streetAddress, and sameAs (Instagram/Facebook/YouTube URLs) once finalized.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Fresh Seafood Collection",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sea Fish Delivery in OMR, Chennai",
          description: "Coastal favourites for curry or fry, hygienically cleaned and delivered fresh.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Freshwater Fish Delivery in OMR, Chennai",
          description: "Familiar freshwater picks for everyday home cooking.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Fresh Prawns Delivery in OMR, Chennai",
          description: "Carefully selected prawns ideal for masalas, fries, and biryani.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Fresh Crabs Delivery in OMR, Chennai",
          description: "Fresh crabs made for rich, peppery gravies.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Squid & Cuttlefish Delivery in OMR, Chennai",
          description: "Cleaned squid and cuttlefish great for quick, spicy stir-fries.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Ready to Cook Seafood in OMR, Chennai",
          description: "Less prep, more time to enjoy with hygienically prepared cuts.",
        },
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: "OMR Fresh Fish",
  description:
    "Fresh fish and seafood delivered to your doorstep in Chennai's OMR region.",
  inLanguage: "en-IN",
  publisher: {
    "@id": `${BASE_URL}/#localbusiness`,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How can I order fresh seafood?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Download the OMR Fresh Fish mobile app, browse our daily fresh seafood categories, pick your preferred weight and cut, and place your order in a few taps.",
      },
    },
    {
      "@type": "Question",
      name: "Which locations do you deliver to?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We currently deliver fresh fish and seafood across Chennai's OMR region. Enter your delivery pin code in the app to check exact slot availability.",
      },
    },
    {
      "@type": "Question",
      name: "How is seafood handled and packaged?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every catch is carefully selected, cleaned under hygienic conditions, and packed cleanly to help preserve freshness until it reaches your doorstep.",
      },
    },
    {
      "@type": "Question",
      name: "How can I download the OMR Fresh Fish app?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use the Google Play or App Store links on this page to download the OMR Fresh Fish mobile app directly to your smartphone.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact customer support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can reach our customer support team via phone, WhatsApp, or email listed in the footer section of the website.",
      },
    },
  ],
};

export default function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}

