import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logos/logo.png"
            alt="RS Official Mock"
            width={50}
            height={50}
            className="rounded-full"
          />

          <div>
            <h1 className="text-xl font-bold text-white">
              RS Official Mock
            </h1>

            <p className="text-sm text-orange-400">
              Ravi Sehwag Official
            </p>
          </div>
        </Link>

        {/* Menu */}
        <div className="hidden lg:flex gap-8 text-gray-300">

          <Link href="/" className="hover:text-orange-400">
            Home
          </Link>

          <Link href="/mock-tests" className="hover:text-orange-400">
            Mock Tests
          </Link>

          <Link href="/pyq" className="hover:text-orange-400">
            PYQs
          </Link>

          <Link href="/daily-quiz" className="hover:text-orange-400">
            Daily Quiz
          </Link>

          <Link href="/current-affairs" className="hover:text-orange-400">
            Current Affairs
          </Link>

        </div>

        {/* Buttons */}
        <div className="flex gap-3">

          <button className="px-5 py-2 border border-orange-500 rounded-lg text-orange-400 hover:bg-orange-500 hover:text-white transition">
            Login
          </button>

          <button className="px-5 py-2 bg-orange-500 rounded-lg hover:bg-orange-600 transition">
            Register
          </button>

        </div>

      </div>
    </nav>
  );
}