import Link from "next/link";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export default function CTASection({
  title = "Ready to Start Saving?",
  subtitle = "Get your free, no-obligation estimate today. Most installations completed within 3-5 business days.",
}: CTASectionProps) {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          {title}
        </h2>
        <p className="text-neutral-300 mb-8 text-lg">{subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="bg-accent hover:bg-accent-hover text-white font-bold px-8 py-4 rounded-md text-lg transition-colors"
          >
            Get Your Free Estimate
          </Link>
          <a
            href="tel:+16025551234"
            className="border-2 border-white text-white font-bold px-8 py-4 rounded-md text-lg hover:bg-white hover:text-primary transition-colors"
          >
            (602) 555-1234
          </a>
        </div>
      </div>
    </section>
  );
}
