function TrustBanner() {
  return (
    <section className="bg-purple-700 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        {/* Message */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl">
            ❤️
          </div>

          <div>
            <h2 className="text-lg font-bold text-white sm:text-xl">
              You are always in safe hands.
            </h2>

            <p className="mt-1 text-sm text-purple-100 sm:text-base">
              We are ready to help, anytime.
            </p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-5 text-sm text-white sm:gap-8">
          <div className="flex items-center gap-2">
            <span>✓</span>
            <span>Expert Doctors</span>
          </div>

          <div className="flex items-center gap-2">
            <span>✓</span>
            <span>Modern Care</span>
          </div>

          <div className="flex items-center gap-2">
            <span>✓</span>
            <span>Patient First</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustBanner;
