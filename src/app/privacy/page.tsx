import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Desert Shield Sun Screens",
};

export default function PrivacyPage() {
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-neutral">
        <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-sm text-neutral-500 mb-8">Last updated: January 2026</p>

        <h2 className="text-xl font-bold mt-8 mb-4">Information We Collect</h2>
        <p className="text-neutral-600 mb-4">
          When you request a free estimate, we collect your name, phone number, email address,
          and property address. This information is used solely to provide you with our services.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">How We Use Your Information</h2>
        <p className="text-neutral-600 mb-4">
          We use your contact information to schedule estimates, provide quotes, and follow up
          on installations. We do not sell, rent, or share your personal information with third
          parties for marketing purposes.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Cookies & Analytics</h2>
        <p className="text-neutral-600 mb-4">
          We use Google Analytics to understand how visitors use our website. This helps us
          improve our services. You can opt out using your browser settings or Google&apos;s opt-out tool.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">Contact</h2>
        <p className="text-neutral-600">
          Questions about this policy? Contact us at info@desertshieldscreens.com or call (602) 555-1234.
        </p>
      </div>
    </section>
  );
}
