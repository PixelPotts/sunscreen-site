export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Desert Shield Sun Screens",
    description:
      "Professional solar screen installation serving the Phoenix metro area. Block up to 90% of heat and save 25-60% on cooling costs.",
    url: "https://desertshieldscreens.com",
    telephone: "+16025551234",
    email: "info@desertshieldscreens.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Phoenix",
      addressRegion: "AZ",
      postalCode: "85001",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "33.4484",
      longitude: "-112.0740",
    },
    areaServed: [
      "Phoenix",
      "Scottsdale",
      "Mesa",
      "Chandler",
      "Gilbert",
      "Tempe",
      "Glendale",
      "Peoria",
      "Surprise",
      "Queen Creek",
      "Goodyear",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00",
      },
    ],
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "200",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Sun Screen Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Window Sun Screen Installation",
            description: "Custom-fit exterior solar screens for residential windows",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Patio Shade Screen Installation",
            description: "Roll-down and fixed patio screens for outdoor living spaces",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Screen Door Installation",
            description: "Sliding, swinging, and retractable screen doors",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
