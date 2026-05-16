import type { Metadata } from "next";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us | Desert Shield Sun Screens",
  description:
    "Family-owned sun screen company serving Phoenix for 15+ years. Licensed, bonded, insured. BBB A+ rated.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-neutral-300 max-w-2xl">
            Family-owned. Locally operated. Proudly serving the Valley since 2010.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                Your Neighbors Trust Us With Their Homes
              </h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                <p>
                  Desert Shield Sun Screens was founded with a simple mission:
                  help Arizona homeowners beat the heat without breaking the bank.
                  What started as a two-person operation has grown into one of the
                  Valley&apos;s most trusted screen installation companies.
                </p>
                <p>
                  Every screen we install is custom-manufactured right here in
                  Phoenix using premium materials from Phifer and Textilene. We
                  never use off-the-shelf products or shortcuts—because your home
                  deserves better.
                </p>
                <p>
                  Our team of licensed installers treats every job like it&apos;s our
                  own home. We show up on time, work clean, and don&apos;t leave until
                  you&apos;re completely satisfied. That&apos;s why over 80% of our business
                  comes from referrals and repeat customers.
                </p>
              </div>
            </div>
            <div className="bg-neutral-100 rounded-lg aspect-[4/3] flex items-center justify-center">
              <div className="text-center text-neutral-400">
                <svg className="w-16 h-16 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <p className="text-sm">Team Photo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent">15+</div>
              <div className="text-sm text-neutral-600 mt-1">Years in Business</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent">5,000+</div>
              <div className="text-sm text-neutral-600 mt-1">Homes Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent">4.9</div>
              <div className="text-sm text-neutral-600 mt-1">Google Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent">A+</div>
              <div className="text-sm text-neutral-600 mt-1">BBB Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Licensed & Insured</h3>
              <p className="text-sm text-neutral-600">
                Fully licensed (ROC# 123456), bonded, and insured. Your home is
                protected throughout the installation process.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">10-Year Warranty</h3>
              <p className="text-sm text-neutral-600">
                Every installation backed by our comprehensive 10-year warranty
                on materials and workmanship.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Local & Family-Owned</h3>
              <p className="text-sm text-neutral-600">
                We live here too. Our reputation in this community matters to us,
                and we treat every customer like a neighbor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
