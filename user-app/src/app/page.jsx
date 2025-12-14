import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold mb-4">Welcome to Fleet Management</h1>
      <p className="mb-8 text-gray-600">
        The best solution for Owners, Drivers, and Customers.
      </p>

      <div className="space-x-4">
        <Link
          href="/signup"
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Get Started
        </Link>
        <Link
          href="/login"
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
