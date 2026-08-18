import { CalendarCheck, Phone } from "lucide-react";

function CTA() {
  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-purple-700 px-8 py-14 shadow-2xl shadow-purple-100 sm:px-12 lg:px-16">
          {/* Decorative Circles */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-pink-300/10" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            {/* Content */}
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-purple-100">
                Your Smile Deserves the Best Care
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Ready to Take the Next Step Towards a Healthier Smile?
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-purple-100 sm:text-lg">
                Book an appointment with our experienced dental team and receive
                personalized care in a comfortable environment.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                {/* Appointment Button */}
                <a
                  href="#appointment"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-purple-700 transition duration-300 hover:-translate-y-1 hover:bg-purple-50"
                >
                  <CalendarCheck size={20} />
                  Fix an Appointment
                </a>

                {/* Contact Button */}
                <a
                  href="#appointment"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  <Phone size={20} />
                  Contact Us
                </a>
              </div>
            </div>

            {/* Appointment Badge */}
            <div className="hidden h-40 w-40 items-center justify-center rounded-full border border-white/20 bg-white/10 lg:flex">
              <div className="text-center text-white">
                <CalendarCheck className="mx-auto mb-2" size={34} />

                <p className="text-sm font-semibold">Book Your</p>

                <p className="text-sm">Visit Today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
