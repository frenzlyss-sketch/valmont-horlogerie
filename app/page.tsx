import React from "react";
import MaisonClientExperience from "@/components/MaisonClientExperience";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: "Valmont & Fils",
    description:
      "Независимая швейцарская мануфактура высокого часового искусства во Флерье, основанная в 1894 году.",
    url:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://frenzlyss-sketch.github.io/valmont-horlogerie",
    foundingDate: "1894",
    location: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rue du Temple 14",
        addressLocality: "Fleurier",
        postalCode: "2114",
        addressCountry: "CH",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MaisonClientExperience />
    </>
  );
}
