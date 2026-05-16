import type { Metadata } from "next";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Reviews | Desert Shield Sun Screens",
  description:
    "Read what our customers say about Desert Shield Sun Screens. 200+ 5-star reviews.",
};

const reviews = [
  {
    name: "Mike & Sarah R.",
    location: "Gilbert, AZ",
    rating: 5,
    date: "2 weeks ago",
    text: "Our electric bill dropped $80/month after installing sun screens on the west side of our house. The crew was professional, showed up on time, and finished the whole house in about 4 hours. Best investment we've made for our home.",
  },
  {
    name: "Jennifer L.",
    location: "Chandler, AZ",
    rating: 5,
    date: "1 month ago",
    text: "Professional, on time, and the screens look great. You can barely see them from inside but they make a huge difference in heat. My living room used to be unbearable after 2pm—now it's comfortable all day.",
  },
  {
    name: "David P.",
    location: "Mesa, AZ",
    rating: 5,
    date: "1 month ago",
    text: "Got the whole house done for a great price. The team was respectful of our property and finished in one day. Even helped me understand the SRP rebate paperwork. Will recommend to everyone.",
  },
  {
    name: "Patricia M.",
    location: "Scottsdale, AZ",
    rating: 5,
    date: "2 months ago",
    text: "Had 14 windows done with the 90% shade factor. The difference is incredible—our house stays so much cooler now. The installer took extra care around our landscaping. Very impressed with the quality.",
  },
  {
    name: "Robert K.",
    location: "Phoenix, AZ",
    rating: 5,
    date: "2 months ago",
    text: "Second time using Desert Shield. First time was our old house 8 years ago and those screens are still perfect. That's why we called them again for the new house. Consistent quality.",
  },
  {
    name: "Maria G.",
    location: "Tempe, AZ",
    rating: 5,
    date: "3 months ago",
    text: "The patio roll-down screens they installed are amazing. We can actually use our back patio in the summer now. The motorized option is so convenient. Great communication throughout the process.",
  },
  {
    name: "James T.",
    location: "Surprise, AZ",
    rating: 5,
    date: "3 months ago",
    text: "Got estimates from 3 companies. Desert Shield wasn't the cheapest but they had the best warranty and the most professional presentation. You get what you pay for—these screens are top quality.",
  },
  {
    name: "Linda & Frank W.",
    location: "Queen Creek, AZ",
    rating: 5,
    date: "4 months ago",
    text: "28 windows in our new build. They worked with our builder's schedule and got everything done before we moved in. Perfect timing and the house stays cool even on the hottest days.",
  },
  {
    name: "Anthony S.",
    location: "Glendale, AZ",
    rating: 4,
    date: "4 months ago",
    text: "Great product and good installation. Only reason for 4 stars is scheduling took a bit longer than expected due to high demand. But the end result is excellent—screens look clean and professional.",
  },
  {
    name: "Susan B.",
    location: "Peoria, AZ",
    rating: 5,
    date: "5 months ago",
    text: "Our HOA was picky about the frame color but Desert Shield had the exact match. They even provided a sample for HOA approval before ordering. That kind of attention to detail matters.",
  },
  {
    name: "Carlos R.",
    location: "Goodyear, AZ",
    rating: 5,
    date: "5 months ago",
    text: "Had my carport screened in and it's made a huge difference. My car's interior doesn't burn anymore and I can actually work in the garage during summer. Simple but effective.",
  },
  {
    name: "Nancy D.",
    location: "Cave Creek, AZ",
    rating: 5,
    date: "6 months ago",
    text: "Custom arch windows are expensive everywhere but Desert Shield gave us the fairest price. The screens fit perfectly and blend right in with our home's aesthetic. Very happy.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Customer Reviews</h1>
          <p className="text-xl text-neutral-300 max-w-2xl">
            Don&apos;t just take our word for it—here&apos;s what our customers have to say.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="text-3xl font-bold">4.9</span>
            <span className="text-accent text-xl">★★★★★</span>
            <span className="text-neutral-300">Based on 200+ reviews</span>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="border border-neutral-200 rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-accent">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </span>
                  <span className="text-xs text-neutral-400">{review.date}</span>
                </div>
                <p className="text-neutral-700 text-sm mb-4 leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="border-t border-neutral-100 pt-3">
                  <p className="font-semibold text-sm text-neutral-900">
                    {review.name}
                  </p>
                  <p className="text-xs text-neutral-500">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Join 5,000+ Happy Customers"
        subtitle="See for yourself why we're the Valley's most trusted sun screen installer."
      />
    </>
  );
}
