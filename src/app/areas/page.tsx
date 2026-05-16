import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Service Areas | Desert Shield Sun Screens",
  description:
    "Sun screen installation in Phoenix, Scottsdale, Mesa, Chandler, Gilbert, Tempe, Glendale, Peoria, and surrounding areas.",
};

const areas = [
  {
    city: "Phoenix",
    neighborhoods: ["Arcadia", "Biltmore", "Ahwatukee", "Desert Ridge", "North Phoenix", "South Mountain"],
  },
  {
    city: "Scottsdale",
    neighborhoods: ["North Scottsdale", "Old Town", "DC Ranch", "Grayhawk", "McCormick Ranch"],
  },
  {
    city: "Mesa",
    neighborhoods: ["East Mesa", "Red Mountain", "Superstition Springs", "Las Sendas"],
  },
  {
    city: "Chandler",
    neighborhoods: ["Ocotillo", "Sun Lakes", "Chandler Heights", "Downtown Chandler"],
  },
  {
    city: "Gilbert",
    neighborhoods: ["Val Vista Lakes", "Power Ranch", "Agritopia", "Morrison Ranch"],
  },
  {
    city: "Tempe",
    neighborhoods: ["South Tempe", "North Tempe", "Tempe Town Lake area", "Kyrene Corridor"],
  },
  {
    city: "Glendale",
    neighborhoods: ["Arrowhead", "Westgate", "Historic Downtown"],
  },
  {
    city: "Peoria",
    neighborhoods: ["Vistancia", "Lake Pleasant", "Old Town Peoria"],
  },
  {
    city: "Surprise",
    neighborhoods: ["Sun City Grand", "Marley Park", "Surprise Farms"],
  },
  {
    city: "Queen Creek",
    neighborhoods: ["San Tan Valley", "Ironwood Crossing", "Encanterra"],
  },
  {
    city: "Goodyear",
    neighborhoods: ["Estrella Mountain", "Palm Valley", "PebbleCreek"],
  },
  {
    city: "Cave Creek / Carefree",
    neighborhoods: ["Desert Hills", "Black Mountain"],
  },
];

export default function AreasPage() {
  return (
    <>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Service Areas</h1>
          <p className="text-xl text-neutral-300 max-w-2xl">
            Proudly serving the entire Phoenix metro area and surrounding
            communities.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area) => (
              <div
                key={area.city}
                className="border border-neutral-200 rounded-lg p-6 hover:border-accent transition-colors"
              >
                <h2 className="text-xl font-bold text-neutral-900 mb-3">
                  {area.city}
                </h2>
                <ul className="space-y-1">
                  {area.neighborhoods.map((n) => (
                    <li key={n} className="text-sm text-neutral-600">
                      {n}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-block mt-4 text-sm font-semibold text-accent hover:underline"
                >
                  Get estimate in {area.city} →
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-neutral-50 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold text-neutral-900 mb-2">
              Don&apos;t See Your Area?
            </h3>
            <p className="text-neutral-600 mb-4">
              We may still be able to help. Give us a call to check availability
              in your location.
            </p>
            <a
              href="tel:+16025551234"
              className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-md hover:bg-primary-light transition-colors"
            >
              Call (602) 555-1234
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
