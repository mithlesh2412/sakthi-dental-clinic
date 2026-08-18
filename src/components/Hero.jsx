function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-pink-50"
    >
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        {/* Left Content */}
        <div className="max-w-xl">
          {/* Badge */}
          <span className="mb-5 inline-block animate-[fadeInUp_0.6s_ease-out] rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            Compassionate Dental Care
          </span>

          {/* Heading */}
          <h1 className="animate-[fadeInUp_0.7s_ease-out] text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Specialized Dental Care for{" "}
            <span className="text-purple-700">Women, Children & Families</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-lg animate-[fadeInUp_0.8s_ease-out] text-lg leading-8 text-gray-600">
            Experience compassionate, expert-led dental services tailored to
            your needs, all in a modern and welcoming environment.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex animate-[fadeInUp_0.9s_ease-out] flex-col gap-4 sm:flex-row">
            <a
              href="#appointment"
              className="rounded-full bg-purple-600 px-7 py-3.5 text-center font-semibold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-1 hover:bg-purple-700"
            >
              Fix an Appointment
            </a>

            <a
              href="#treatments"
              className="rounded-full border border-purple-200 bg-white px-7 py-3.5 text-center font-semibold text-purple-700 transition duration-300 hover:-translate-y-1 hover:border-purple-400"
            >
              Explore Treatments
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex animate-[fadeInUp_1s_ease-out] flex-wrap gap-6 border-t border-purple-100 pt-6">
            <div>
              <p className="text-xl font-bold text-gray-900">20+</p>

              <p className="text-sm text-gray-500">Years Experience</p>
            </div>

            <div>
              <p className="text-xl font-bold text-gray-900">9 AM – 7 PM</p>

              <p className="text-sm text-gray-500">Open Daily</p>
            </div>

            <div>
              <p className="text-xl font-bold text-gray-900">Expert</p>

              <p className="text-sm text-gray-500">Dental Team</p>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative flex animate-[fadeIn_1s_ease-out] justify-center md:justify-end">
          {/* Decorative background */}
          <div className="absolute h-72 w-72 rounded-full bg-purple-200/50 blur-3xl md:h-96 md:w-96" />

          {/* Image placeholder */}
          <div className="relative flex h-[420px] w-full max-w-md items-center justify-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-purple-200 to-pink-100 shadow-2xl shadow-purple-100">
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl shadow-lg">
                🦷
              </div>

              <p className="font-semibold text-purple-800">
                Sakthi Dental Clinic
              </p>

              <p className="mt-1 text-sm text-purple-600">
                Your Smile, Our Care
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
