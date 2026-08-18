const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Clinic */}
          <div>
            <h2 className="text-2xl font-bold text-cyan-400">
              Sakthi Dental Clinic
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              Providing quality dental care with modern technology and a
              patient-first approach.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

            <div className="space-y-3">
              <a
                href="#home"
                className="block text-gray-400 hover:text-cyan-400 transition"
              >
                Home
              </a>

              <a
                href="#doctor"
                className="block text-gray-400 hover:text-cyan-400 transition"
              >
                About
              </a>

              <a
                href="#treatments"
                className="block text-gray-400 hover:text-cyan-400 transition"
              >
                Treatments
              </a>

              <a
                href="#testimonials"
                className="block text-gray-400 hover:text-cyan-400 transition"
              >
                Testimonials
              </a>

              <a
                href="#appointment"
                className="block text-gray-400 hover:text-cyan-400 transition"
              >
                Appointment
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>

            <div className="space-y-3 text-gray-400">
              <p>📍 Chennai, Tamil Nadu</p>
              <p>📞 +91 XXXXX XXXXX</p>
              <p>✉️ info@sakthidentalclinic.com</p>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Opening Hours</h3>

            <div className="space-y-3 text-gray-400">
              <p>Monday - Saturday</p>
              <p>9:00 AM - 8:00 PM</p>

              <p className="mt-4">Sunday</p>
              <p>Closed</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center">
          <p className="text-gray-500">
            © {new Date().getFullYear()} Sakthi Dental Clinic. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
