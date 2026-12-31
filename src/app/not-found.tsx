import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#080b14] text-white px-6 text-center">
      <h1 className="text-8xl font-bold text-emerald-400">
        404
      </h1>

      <h2 className="text-2xl font-bold mt-6">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-3">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="mt-8 bg-emerald-400 text-black font-bold px-8 py-3 rounded-xl"
      >
        Back to Home
      </Link>
    </main>
  );
}