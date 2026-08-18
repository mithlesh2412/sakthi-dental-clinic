import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-purple-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6">
        {/* Top Navbar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a href="#home" onClick={closeMenu}>
            <h1 className="text-xl font-bold text-purple-700">
              Sakthi Dental Clinic
            </h1>

            <p className="text-xs text-gray-500">Caring for Every Smile</p>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#home"
              className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
            >
              Home
            </a>

            <a
              href="#doctor"
              className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
            >
              About
            </a>

            <a
              href="#treatments"
              className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
            >
              Treatments
            </a>

            <a
              href="#testimonials"
              className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
            >
              FAQs
            </a>

            <a
              href="#appointment"
              className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
            >
              Contact
            </a>

            <a
              href="#appointment"
              className="rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              Fix an Appointment
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-2xl text-gray-700 transition hover:bg-purple-50 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="border-t border-purple-100 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              <a
                href="#home"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
              >
                Home
              </a>

              <a
                href="#doctor"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
              >
                About
              </a>

              <a
                href="#treatments"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
              >
                Treatments
              </a>

              <a
                href="#testimonials"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
              >
                FAQs
              </a>

              <a
                href="#appointment"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-600"
              >
                Contact
              </a>

              <a
                href="#appointment"
                onClick={closeMenu}
                className="mt-2 rounded-full bg-purple-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-purple-700"
              >
                Fix an Appointment
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
