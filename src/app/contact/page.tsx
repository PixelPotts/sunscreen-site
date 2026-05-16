import type { Metadata } from "next";
import EstimateForm from "@/components/EstimateForm";

export const metadata: Metadata = {
  title: "Free Estimate | Desert Shield Sun Screens",
  description:
    "Get a free, no-obligation estimate for sun screen installation. Contact us today for fast, professional service.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get Your Free Estimate
          </h1>
          <p className="text-xl text-neutral-300 max-w-2xl">
            Fill out the form below or give us a call. We respond within 24 hours
            and most estimates are scheduled within the week.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-neutral-200 rounded-lg p-6 md:p-8">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                  Request Your Free Estimate
                </h2>
                <EstimateForm />
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2">
              <div className="space-y-8">
                {/* Phone */}
                <div>
                  <h3 className="font-bold text-neutral-900 mb-2">Call Us</h3>
                  <a
                    href="tel:+16025551234"
                    className="text-2xl font-bold text-accent hover:underline"
                  >
                    (602) 555-1234
                  </a>
                  <p className="text-sm text-neutral-600 mt-1">
                    Mon-Fri 7AM-5PM, Sat 8AM-2PM
                  </p>
                </div>

                {/* Email */}
                <div>
                  <h3 className="font-bold text-neutral-900 mb-2">Email</h3>
                  <a
                    href="mailto:info@desertshieldscreens.com"
                    className="text-primary hover:underline"
                  >
                    info@desertshieldscreens.com
                  </a>
                </div>

                {/* Address */}
                <div>
                  <h3 className="font-bold text-neutral-900 mb-2">Location</h3>
                  <p className="text-neutral-600">
                    Phoenix, AZ 85001<br />
                    Serving the entire Valley
                  </p>
                </div>

                {/* What to expect */}
                <div className="bg-neutral-50 rounded-lg p-6">
                  <h3 className="font-bold text-neutral-900 mb-3">
                    What to Expect
                  </h3>
                  <ol className="space-y-3 text-sm text-neutral-600">
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center">
                        1
                      </span>
                      <span>
                        We&apos;ll contact you within 24 hours to schedule a
                        convenient time for your free in-home estimate.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center">
                        2
                      </span>
                      <span>
                        Our estimator visits your home, measures windows, and
                        discusses shade factors and colors with you.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center">
                        3
                      </span>
                      <span>
                        You receive a detailed written quote on the spot. No
                        pressure, no obligation.
                      </span>
                    </li>
                  </ol>
                </div>

                {/* Guarantee */}
                <div className="border border-neutral-200 rounded-lg p-6">
                  <h3 className="font-bold text-neutral-900 mb-2">
                    Our Guarantee
                  </h3>
                  <ul className="space-y-2 text-sm text-neutral-600">
                    <li className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      No high-pressure sales tactics
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Written quote valid for 30 days
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Price match guarantee
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      100% satisfaction or we make it right
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
