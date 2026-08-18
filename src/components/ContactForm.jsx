import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    // Hide success message after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    event.target.reset();
  };

  return (
    <section id="appointment" className="bg-white px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            Book Your Visit
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Let's Take Care of Your Smile
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Fill in the form below and our team will get in touch with you
            regarding your appointment.
          </p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-green-200 bg-green-50 px-6 py-4 text-center">
            <p className="font-semibold text-green-700">
              ✓ Appointment request submitted successfully!
            </p>

            <p className="mt-1 text-sm text-green-600">
              Our team will contact you shortly to confirm your appointment.
            </p>
          </div>
        )}

        {/* Main Content */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact Information */}
          <div className="rounded-[2rem] bg-purple-700 p-8 text-white sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-purple-200">
              Get in Touch
            </p>

            <h3 className="mt-4 text-3xl font-bold">We're here to help.</h3>

            <p className="mt-5 leading-7 text-purple-100">
              Whether you need a routine check-up or specialized dental care,
              our team is ready to help you find the right treatment.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-sm text-purple-200">Phone</p>
                  <p className="mt-1 font-semibold">+91 XXXXX XXXXX</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-sm text-purple-200">Email</p>
                  <p className="mt-1 font-semibold">
                    contact@sakthidentalclinic.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Clock3 size={20} />
                </div>

                <div>
                  <p className="text-sm text-purple-200">Opening Hours</p>

                  <p className="mt-1 font-semibold">9:00 AM – 7:00 PM</p>

                  <p className="text-sm text-purple-200">Monday – Sunday</p>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-purple-100 bg-purple-50/50 p-8 sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Enter phone number"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter email address"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* Treatment */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Treatment
                </label>

                <select
                  name="treatment"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-gray-600 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                >
                  <option value="" disabled>
                    Select treatment
                  </option>
                  <option>Tooth Extraction</option>
                  <option>Artificial Complete Denture</option>
                  <option>Tooth Filling</option>
                  <option>Teeth Cleaning & Scaling</option>
                  <option>Bleaching</option>
                  <option>Orthodontic Treatment</option>
                  <option>General Consultation</option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Preferred Date
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="date"
                    name="date"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 text-gray-600 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* Time */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Preferred Time
                </label>

                <div className="relative">
                  <Clock3
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="time"
                    name="time"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 text-gray-600 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Message
                </label>

                <div className="relative">
                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-gray-400"
                  />

                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Tell us how we can help you..."
                    className="w-full resize-none rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-100"
            >
              <Send size={18} />
              Request Appointment
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              Our team will contact you to confirm your appointment.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
