import type { Metadata } from "next";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Gallery | Desert Shield Sun Screens",
  description:
    "See our completed sun screen installations. Before and after photos of window screens, patio shades, and more.",
};

const projects = [
  {
    title: "Full Home - Gilbert",
    desc: "22 windows, 90% shade factor, bronze frames",
    category: "Window Screens",
  },
  {
    title: "Patio Enclosure - Scottsdale",
    desc: "3-panel roll-down motorized shade system",
    category: "Patio Screens",
  },
  {
    title: "West-Facing Wall - Mesa",
    desc: "8 windows, 95% shade factor for extreme afternoon sun",
    category: "Window Screens",
  },
  {
    title: "Custom Arch Windows - Chandler",
    desc: "5 specialty-shaped screens with custom frames",
    category: "Window Screens",
  },
  {
    title: "2-Car Carport - Tempe",
    desc: "Full carport enclosure with ventilation panels",
    category: "Carport",
  },
  {
    title: "Backyard Pergola - Phoenix",
    desc: "Fixed shade panels with bug screen combo",
    category: "Patio Screens",
  },
  {
    title: "Sliding Door Screens - Surprise",
    desc: "Heavy-duty pet-proof sliding screen doors",
    category: "Screen Doors",
  },
  {
    title: "New Construction - Queen Creek",
    desc: "28 windows, whole-home installation",
    category: "Window Screens",
  },
  {
    title: "Commercial Office - Tempe",
    desc: "Full building exterior solar screens",
    category: "Commercial",
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Work</h1>
          <p className="text-xl text-neutral-300 max-w-2xl">
            Browse completed installations across the Phoenix metro area.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group rounded-lg overflow-hidden border border-neutral-200"
              >
                {/* Image placeholder */}
                <div className="bg-neutral-100 aspect-[4/3] flex items-center justify-center">
                  <div className="text-center text-neutral-400">
                    <svg
                      className="w-12 h-12 mx-auto mb-2"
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
                    <p className="text-xs">Before / After</p>
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wide">
                    {project.category}
                  </span>
                  <h3 className="font-bold text-neutral-900 mt-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 mt-1">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Like What You See?" subtitle="Get the same quality for your home. Free estimates, no obligation." />
    </>
  );
}
