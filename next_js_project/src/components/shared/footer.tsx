import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          
          <div>
            <Link href="/" className="text-2xl font-bold">
              RentNest
            </Link>

            <p className="mt-4 text-sm text-slate-400">
              Find comfortable rental properties and connect with trusted
              landlords.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Quick Links</h3>

            <div className="mt-4 flex flex-col gap-2">
              <Link href="/" className="text-sm text-slate-400 hover:text-white">
                Home
              </Link>

              <Link
                href="/properties"
                className="text-sm text-slate-400 hover:text-white"
              >
                Properties
              </Link>

              <Link
                href="/auth/login"
                className="text-sm text-slate-400 hover:text-white"
              >
                Login
              </Link>

              <Link
                href="/auth/register"
                className="text-sm text-slate-400 hover:text-white"
              >
                Register
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">RentNest</h3>

            <p className="mt-4 text-sm text-slate-400">
              A simple and modern platform for finding and listing rental
              properties.
            </p>
          </div>

        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} RentNest. All rights reserved.
        </div>
      </div>
    </footer>
  );
}