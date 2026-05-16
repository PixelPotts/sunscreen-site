import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Services | Desert Shield Sun Screens",
  description:
    "Window sun screens, patio shade screens, screen doors, carport screens, and re-screening services. Custom-manufactured and professionally installed.",
};

const services = [
  {
    id: "window",
    title: "Window Sun Screens",
    price: "From $85/window installed",
    description:
      "Our most popular service. Custom-fit exterior solar screens mount on the outside of your windows to block heat before it enters your home. Available in 80%, 90%, and 95% shade factors.",
    features: [
      "Custom-measured for a precise fit",
      "Premium Phifer and Textilene fabrics",
      "Multiple shade factors: 80%, 90%, 95%",
      "10+ frame colors to match your home",
      "Easy clip-on/off for window cleaning",
      "10-year warranty on materials",
    ],
  },
  {
    id: "patio",
    title: "Patio Shade Screens",
    price: "From $200 per opening",
    description:
      "Extend your outdoor living space with fixed or roll-down patio screens. Enjoy your patio year-round without the intense heat, while keeping bugs out.",
    features: [
      "Roll-down and fixed panel options",
      "Manual or motorized operation",
      "Wind-rated designs for Arizona storms",
      "Blocks up to 95% UV rays",
      "Bug screen options available",
      "Custom sizes for any patio opening",
    ],
  },
  {
    id: "doors",
    title: "Screen Doors",
    price: "From $150 installed",
    description:
      "Professional screen door installation for sliding glass doors, front entries, and garage openings. Let the breeze in while keeping bugs out.",
    features: [
      "Sliding, swinging, and retractable styles",
      "Heavy-duty pet-resistant mesh",
      "Solar mesh options for heat reduction",
      "Self-closing hinges available",
      "ADA-compliant options",
      "Color-matched to your door frame",
    ],
  },
  {
    id: "carport",
    title: "Carport & Garage Screens",
    price: "From $300 per bay",
    description:
      "Protect your vehicles from sun damage and create usable shaded workspace. Our carport screens dramatically reduce surface temperatures.",
    features: [
      "Custom-fit to any carport structure",
      "Reduce vehicle interior temps 30-40°F",
      "Create shaded workshop areas",
      "Wind-resistant mounting hardware",
      "Ventilation-friendly design",
      "UV protection for paint and interiors",
    ],
  },
  {
    id: "rescreen",
    title: "Re-Screening & Repairs",
    price: "From $40/screen",
    description:
      "Got torn, faded, or damaged screens? We repair and re-screen existing frames with fresh fabric. Fast turnaround, often same-day for small jobs.",
    features: [
      "Same-day service for 1-5 screens",
      "New fabric on your existing frames",
      "Upgrade from standard to solar mesh",
      "Frame repair and replacement",
      "Pet damage repair specialists",
      "Bulk discounts for full-home jobs",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-neutral-300 max-w-2xl">
            Custom-manufactured sun screens and professional installation for
            every need. All backed by our 10-year warranty.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, idx) => (
              <div
                key={service.id}
                id={service.id}
                className={`scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                    {service.title}
                  </h2>
                  <p className="text-lg font-semibold text-accent mb-4">
                    {service.price}
                  </p>
                  <p className="text-neutral-600 mb-6 text-lg leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-neutral-700"
                      >
                        <svg
                          className="w-5 h-5 text-accent mt-0.5 shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-block bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded-md transition-colors"
                  >
                    Get a Quote
                  </Link>
                </div>

                {/* Image placeholder */}
                <div
                  className={`bg-neutral-100 rounded-lg aspect-[4/3] flex items-center justify-center ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="text-center text-neutral-400">
                    <svg
                      className="w-16 h-16 mx-auto mb-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <p className="text-sm">Service Photo</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">
            Premium Materials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg border border-neutral-200">
              <h3 className="font-bold text-lg mb-2">80% Shade Factor</h3>
              <p className="text-neutral-600 text-sm">
                Best for east/north-facing windows. Good heat reduction while
                maintaining maximum visibility and natural light.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-accent">
              <div className="text-xs font-semibold text-accent mb-1">
                MOST POPULAR
              </div>
              <h3 className="font-bold text-lg mb-2">90% Shade Factor</h3>
              <p className="text-neutral-600 text-sm">
                The sweet spot for most homes. Blocks 90% of solar energy while
                maintaining good outward visibility.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-neutral-200">
              <h3 className="font-bold text-lg mb-2">95% Shade Factor</h3>
              <p className="text-neutral-600 text-sm">
                Maximum heat blocking for south/west-facing windows. Ideal for
                rooms that get intense afternoon sun.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
