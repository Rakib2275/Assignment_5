export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-400">
              Welcome to RentNest
            </p>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Find a place you can call home.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Discover comfortable and affordable rental properties in your
              preferred location.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/properties"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Browse Properties
              </a>

              <a
                href="/auth/register"
                className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white hover:bg-slate-800"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Find Properties</h2>

            <p className="mt-2 text-slate-600">
              Search and filter rental properties based on your requirements.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Easy Rental Requests</h2>

            <p className="mt-2 text-slate-600">
              Send rental requests directly to property owners.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Secure Payments</h2>

            <p className="mt-2 text-slate-600">
              Complete your rental payment through a secure payment gateway.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}