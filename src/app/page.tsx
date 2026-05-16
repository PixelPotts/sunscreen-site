import Link from "next/link";
import TrustBar from "@/components/TrustBar";
import CTASection from "@/components/CTASection";

const benefits = [
  {
    title: "Block 90% of Heat",
    desc: "Our premium solar screens block up to 90% of the sun's energy before it enters your home.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: "Save 25-60% on AC",
    desc: "Dramatically reduce your cooling costs with exterior sun screens that stop heat at the source.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Protect Furnishings",
    desc: "UV rays damage furniture, flooring, and artwork. Our screens protect your interior investment.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Maintain Your View",
    desc: "See clearly through our screens while blocking heat. Visibility from inside remains excellent.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
];

const services = [
  {
    title: "Window Sun Screens",
    desc: "Custom-fit exterior solar screens for every window in your home.",
    price: "From $85/window",
    href: "/services#window",
  },
  {
    title: "Patio Shade Screens",
    desc: "Roll-down and fixed patio screens for year-round outdoor comfort.",
    price: "From $200",
    href: "/services#patio",
  },
  {
    title: "Screen Doors",
    desc: "Sliding, swinging, and retractable screen doors professionally installed.",
    price: "From $150",
    href: "/services#doors",
  },
  {
    title: "Carport Screens",
    desc: "Protect vehicles and create shaded workspace with custom carport screens.",
    price: "From $300",
    href: "/services#carport",
  },
];

const steps = [
  {
    num: "1",
    title: "Free Estimate",
    desc: "We visit your home, assess your needs, and provide a detailed no-obligation quote.",
  },
  {
    num: "2",
    title: "Custom Fabrication",
    desc: "Each screen is custom-built to your exact window measurements using premium materials.",
  },
  {
    num: "3",
    title: "Professional Install",
    desc: "Our licensed installers complete your project quickly with a clean, secure fit.",
  },
];

const testimonials = [
  {
    text: "Our electric bill dropped $80/month after installing sun screens on the west side of our house. Best investment we've made.",
    name: "Mike & Sarah R.",
    location: "Gilbert, AZ",
  },
  {
    text: "Professional, on time, and the screens look great. You can barely see them from inside but they make a huge difference in heat.",
    name: "Jennifer L.",
    location: "Chandler, AZ",
  },
  {
    text: "Got the whole house done for a great price. The team was respectful of our property and finished in one day.",
    name: "David P.",
    location: "Mesa, AZ",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Professional Sun Screen Installation
            </h1>
            <p className="text-xl md:text-2xl text-neutral-300 mb-8 leading-relaxed">
              Block up to 90% of heat. Save 25-60% on cooling costs.
              Custom-manufactured and professionally installed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-accent hover:bg-accent-hover text-white font-bold px-8 py-4 rounded-md text-lg transition-colors text-center"
              >
                Get Your Free Estimate
              </Link>
              <a
                href="tel:+16025551234"
                className="border-2 border-white/30 hover:border-white text-white font-semibold px-8 py-4 rounded-md text-lg transition-colors text-center"
              >
                Call (602) 555-1234
              </a>
            </div>
            <p className="text-sm text-neutral-300 mt-4">
              Serving the Phoenix metro area for 15+ years
            </p>
          </div>
        </div>
        {/* Decorative background element */}
        <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] opacity-5" />
      </section>

      <TrustBar />

      {/* Benefits */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Why Solar Screens?
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Exterior sun screens are the most effective way to reduce heat gain
              and lower your energy bills.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b) => (
              <div key={b.title} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-accent/10 text-accent rounded-lg mb-4">
                  {b.icon}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">
                  {b.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-neutral-600">
              Custom solutions for every sun protection need.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="bg-white rounded-lg p-6 border border-neutral-200 hover:border-accent hover:shadow-md transition-all group"
              >
                <h3 className="text-lg font-bold text-neutral-900 mb-2 group-hover:text-accent transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-neutral-600 mb-4">{s.desc}</p>
                <p className="text-sm font-semibold text-accent">{s.price}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/services"
              className="text-primary font-semibold hover:underline"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent text-white font-bold text-xl rounded-full mb-4">
                  {s.num}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-neutral-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-lg p-6 border border-neutral-200"
              >
                <div className="text-accent mb-3">★★★★★</div>
                <p className="text-neutral-700 mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <p className="text-sm font-semibold text-neutral-900">
                  {t.name}
                </p>
                <p className="text-sm text-neutral-500">{t.location}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/reviews"
              className="text-primary font-semibold hover:underline"
            >
              Read More Reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* Energy Savings Callout */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-8 md:p-12 text-white">
            <div className="max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Eligible for Utility Rebates
              </h2>
              <p className="text-neutral-200 text-lg mb-6">
                Many utility companies offer rebates for qualifying solar screen
                installations. We&apos;ll help you navigate the paperwork and maximize
                your savings.
              </p>
              <Link
                href="/faq#rebates"
                className="inline-block bg-white text-primary font-semibold px-6 py-3 rounded-md hover:bg-neutral-100 transition-colors"
              >
                Learn About Rebates
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
