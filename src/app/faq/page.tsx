import type { Metadata } from "next";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "FAQ | Desert Shield Sun Screens",
  description:
    "Frequently asked questions about sun screen installation, pricing, materials, energy savings, and utility rebates.",
};

const faqs = [
  {
    q: "How much do sun screens cost?",
    a: "Most standard windows cost $85-$120 each, fully installed. Price varies based on window size, shade factor, and frame color. Large or custom-shaped windows may cost more. We provide free in-home estimates with exact pricing—no surprises.",
  },
  {
    q: "How much will I actually save on my electric bill?",
    a: "Most customers report 25-60% savings on cooling costs, depending on how many windows are covered and their orientation. West and south-facing windows provide the biggest savings. A typical home saves $50-$150/month during summer.",
  },
  {
    q: "What shade factor should I choose?",
    a: "We recommend 90% for most applications—it blocks 90% of solar heat while maintaining good outward visibility. For extreme west/south sun, go with 95%. For east-facing or shaded windows where you want maximum light, 80% works great.",
  },
  {
    q: "Can I still see through sun screens from inside?",
    a: "Yes! Sun screens work like sunglasses for your windows. You can see out clearly during the day. From outside, they provide daytime privacy. At night with interior lights on, visibility reverses slightly.",
  },
  {
    q: "How long does installation take?",
    a: "Most whole-home installations are completed in a single day. A typical 10-15 window home takes 3-4 hours. We schedule installations within 3-5 business days of your approved estimate.",
  },
  {
    q: "Do sun screens damage my windows or frames?",
    a: "No. Our screens mount on the exterior using z-clips or plunger pins that attach to the window frame without drilling into your walls or glass. They can be easily removed for window cleaning.",
  },
  {
    q: "What's the warranty?",
    a: "We offer a 10-year warranty covering both materials and workmanship. This includes fabric fading, frame defects, and installation issues. Normal wear from extreme weather events is covered for the first 5 years.",
  },
  {
    q: "Do you offer utility rebates?",
    a: "Yes! SRP offers $0.80 per square foot for qualifying solar screen installations on single-family homes. APS has similar programs. We handle the rebate paperwork for you and apply it as a credit on your invoice.",
    id: "rebates",
  },
  {
    q: "What's the difference between sun screens and window tinting?",
    a: "Sun screens mount on the exterior and block heat before it reaches the glass—this is significantly more effective than interior tinting. Tint can still allow heat through the glass and may void window warranties. Screens also allow airflow when windows are open.",
  },
  {
    q: "Are sun screens HOA-approved?",
    a: "In most cases, yes. Arizona state law (ARS 33-1808) protects homeowners' right to install energy-efficient devices. Most HOAs require matching frame colors, which we accommodate with 10+ color options. We can provide documentation for your HOA if needed.",
  },
  {
    q: "Can I remove screens for window cleaning?",
    a: "Absolutely. Our screens are designed with easy clip-on/clip-off mounting. Most homeowners can remove and reinstall them in seconds without tools.",
  },
  {
    q: "Do you install on two-story homes?",
    a: "Yes, we install on all home heights. Our team is equipped with proper safety gear and ladders for second and third-story windows. No extra charge for standard two-story homes.",
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-neutral-300 max-w-2xl">
            Everything you need to know about sun screens and our installation
            process.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                id={faq.id}
                className="border border-neutral-200 rounded-lg p-6 scroll-mt-24"
              >
                <h2 className="text-lg font-bold text-neutral-900 mb-3">
                  {faq.q}
                </h2>
                <p className="text-neutral-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-neutral-50 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold text-neutral-900 mb-2">
              Still Have Questions?
            </h3>
            <p className="text-neutral-600 mb-4">
              We&apos;re happy to help. Give us a call or send us a message.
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
