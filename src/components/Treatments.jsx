function Treatments() {
  return (
    <section id="treatments" className="bg-purple-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">
            Our Treatments
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Explore Our Services
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            From preventive dental care to advanced treatments, we provide
            comprehensive solutions for healthy and confident smiles.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">
              Tooth Extraction
            </h3>
            <p className="mt-3 text-gray-600">
              Safe and painless removal of impacted or decayed teeth.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">
              Artificial Complete Denture
            </h3>
            <p className="mt-3 text-gray-600">
              Full mouth replacement to restore confidence and function.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">Tooth Filling</h3>
            <p className="mt-3 text-gray-600">
              Composite fillings for cavity treatment and tooth restoration.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">
              Teeth Cleaning & Scaling
            </h3>
            <p className="mt-3 text-gray-600">
              Preventive care to remove plaque and protect gums.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">Bleaching</h3>
            <p className="mt-3 text-gray-600">
              Cosmetic whitening treatments for a brighter smile.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">
              Orthodontic Treatment
            </h3>
            <p className="mt-3 text-gray-600">
              Braces and aligners to straighten and align teeth.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <button className="rounded-full bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700">
            View Full List of Treatments →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Treatments;
