import { Heart, Stethoscope, ShieldCheck, Cpu } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "All-in-One Care",
    description:
      "From general dentistry to specialized treatments, everything under one roof.",
  },
  {
    icon: Stethoscope,
    title: "Experienced Doctors",
    description:
      "Our dentists are professionally trained and committed to personalized patient care.",
  },
  {
    icon: ShieldCheck,
    title: "Patient-Centric Approach",
    description:
      "We prioritize comfort, safety, and transparency in every treatment we offer.",
  },
  {
    icon: Cpu,
    title: "Technology-Driven Services",
    description: "Modern tools and equipment ensure precision and safety.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-white px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Care That Puts Your Smile First
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            We combine experienced dental professionals, modern technology, and
            compassionate care to make every visit comfortable and reassuring.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-purple-100 bg-purple-50/50 p-7 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-purple-100"
              >
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-purple-600 shadow-sm transition duration-300 group-hover:bg-purple-600 group-hover:text-white">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {feature.description}
                </p>

                {/* Decorative line */}
                <div className="mt-6 h-1 w-10 rounded-full bg-purple-200 transition-all duration-300 group-hover:w-16 group-hover:bg-purple-600" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
