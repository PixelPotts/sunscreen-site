import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Desert Shield Sun Screens",
};

export default function TermsPage() {
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
        <p className="text-sm text-neutral-500 mb-8">Last updated: January 2026</p>

        <h2 className="text-xl font-bold mt-8 mb-4">Services</h2>
        <p className="text-neutral-600 mb-4">
          Desert Shield Sun Screens provides custom solar screen manufacturing and installation
          services. All work is performed by licensed and insured professionals.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Estimates & Pricing</h2>
        <p className="text-neutral-600 mb-4">
          Written estimates are valid for 30 days from the date issued. Final pricing may vary
          if window measurements differ from estimates or if additional work is discovered during
          installation.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Warranty</h2>
        <p className="text-neutral-600 mb-4">
          All installations include a 10-year warranty covering material defects and workmanship.
          Warranty does not cover damage caused by extreme weather events (after year 5), misuse,
          or unauthorized modification.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Payment</h2>
        <p className="text-neutral-600 mb-4">
          Payment is due upon completion of installation. We accept cash, check, and all major
          credit cards. Financing options available for qualifying projects over $1,500.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Cancellation</h2>
        <p className="text-neutral-600 mb-4">
          Orders may be cancelled within 3 business days of signing the agreement at no charge.
          After fabrication begins, a restocking fee may apply.
        </p>
      </div>
    </section>
  );
}
