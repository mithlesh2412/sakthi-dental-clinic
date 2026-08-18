const testimonials = [
  {
    name: "Priya Sharma",
    role: "Patient",
    review:
      "The entire experience was comfortable and reassuring. The team explained everything clearly and made me feel completely at ease.",
  },
  {
    name: "Anita Verma",
    role: "Patient",
    review:
      "I really appreciate the personal attention and care. The clinic feels welcoming, professional, and family-friendly.",
  },
  {
    name: "Rahul Mehta",
    role: "Patient",
    review:
      "The doctors were patient and professional throughout the treatment. I would definitely recommend Sakthi Dental Clinic.",
  },
  {
    name: "Neha Kapoor",
    role: "Patient",
    review:
      "A very pleasant dental experience. The staff was friendly, the environment was clean, and the treatment was handled professionally.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="bg-purple-50 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-purple-700 shadow-sm">
            Patient Stories
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            What Our Patients Say
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Your comfort and trust matter to us. Here's what some of our
            patients have to say about their experience.
          </p>
        </div>

        {/* Testimonials */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex flex-col rounded-3xl bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-100"
            >
              {/* Stars */}
              <div className="flex gap-1 text-lg text-yellow-400">
                ★ ★ ★ ★ ★
              </div>

              {/* Review */}
              <p className="mt-5 flex-1 text-sm leading-7 text-gray-600">
                "{testimonial.review}"
              </p>

              {/* Patient */}
              <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {testimonial.name}
                  </p>

                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
