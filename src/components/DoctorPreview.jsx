function DoctorPreview() {
  return (
    <section id="doctor" className="bg-white px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Doctor Visual */}
          <div className="relative flex justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-purple-100 blur-3xl" />

            <div className="relative flex h-[420px] w-full max-w-md items-center justify-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-purple-100 to-pink-50">
              <div className="text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white text-6xl shadow-lg">
                  👩‍⚕️
                </div>

                <p className="mt-6 text-xl font-bold text-purple-800">
                  Dr. Anupriya
                </p>

                <p className="mt-2 text-sm text-purple-600">
                  Dentist & Founder
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
              Meet Your Dentist
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Experienced Care,
              <span className="text-purple-700"> Personal Attention</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              With over 20 years of experience, Dr. Anupriya and the Sakthi
              Dental Clinic team are committed to providing compassionate,
              personalized dental care for women, children, and families.
            </p>

            {/* Highlights */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  ✓
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    20+ Years of Experience
                  </h3>

                  <p className="mt-1 text-sm text-gray-600">
                    Dedicated to delivering reliable and comfortable dental
                    care.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  ✓
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Patient-Focused Treatment
                  </h3>

                  <p className="mt-1 text-sm text-gray-600">
                    Every treatment is planned around patient comfort and
                    individual needs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  ✓
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Modern Dental Care
                  </h3>

                  <p className="mt-1 text-sm text-gray-600">
                    Combining professional expertise with modern dental
                    technology.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button className="mt-8 rounded-full bg-purple-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-purple-100 transition duration-300 hover:-translate-y-1 hover:bg-purple-700">
              Know More About Us →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DoctorPreview;
