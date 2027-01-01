
import React from "react";
import {
  ShieldCheck,
  Clock,
  BadgeCheck,
  Wallet,
  Headset,
  ThumbsUp,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trusted Professionals",
    description:
      "Our service professionals are verified to help provide a safe and reliable experience.",
  },
  {
    icon: Clock,
    title: "On-Time Service",
    description:
      "We value your time and work to provide services at your scheduled time.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Work",
    description:
      "We focus on quality service and customer satisfaction in every booking.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description:
      "Get clear and reasonable pricing for your home service requirements.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Our support team is available to help you with your service-related queries.",
  },
  {
    icon: ThumbsUp,
    title: "Easy Booking",
    description:
      "Book your required home service through a simple and convenient process.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-16 px-5 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-emerald-800 font-semibold uppercase tracking-widest">
            Why Choose Kemptora
          </p>

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">
            Your Home Deserves the Best Care
          </h1>

          <p className="text-gray-600 mt-5 leading-7">
            We make home services simple, reliable and convenient.
            Choose Kemptora for professional support and a better
            home service experience.
          </p>
        </div>

        {/* Reasons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group p-8 rounded-2xl border border-gray-200
                hover:border-emerald-800 hover:shadow-xl transition duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center
                  rounded-xl bg-emerald-100 text-emerald-800
                  group-hover:bg-emerald-800 group-hover:text-white transition">
                  <Icon size={28} />
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-6">
                  {item.title}
                </h2>

                <p className="text-gray-600 mt-3 leading-7">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-emerald-800 rounded-3xl p-8 md:p-12
          text-center text-white">
          <h2 className="text-2xl md:text-4xl font-bold">
            Ready to Make Your Home Better?
          </h2>

          <p className="mt-4 text-emerald-100">
            Book a home service with Kemptora today.
          </p>

          <a
            href="/services"
            className="inline-block mt-7 bg-white text-emerald-800
            px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition"
          >
            Book a Service
          </a>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
