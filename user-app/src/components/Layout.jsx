import Link from "next/link";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="bg-blue-600 text-white p-4">
        <nav className="flex justify-between container mx-auto">
          <Link href="/" className="font-bold text-xl">
            FleetSys
          </Link>
          <div>
            <Link href="/login" className="mr-4">
              Login
            </Link>
            <Link href="/signup">Signup</Link>
          </div>
        </nav>
      </header>

      <div className="flex flex-1">
        {/* Sidebar - Hidden on mobile */}
        <aside className="w-64 bg-gray-100 p-4 border-r hidden md:block">
          <ul>
            <li className="mb-2">
              <Link
                href="/dashboard/owner"
                className="text-blue-600 hover:underline"
              >
                Owner Dashboard
              </Link>
            </li>
            <li className="mb-2">
              <Link
                href="/dashboard/driver"
                className="text-blue-600 hover:underline"
              >
                Driver Dashboard
              </Link>
            </li>
            <li className="mb-2">
              <Link
                href="/dashboard/customer"
                className="text-blue-600 hover:underline"
              >
                Customer Dashboard
              </Link>
            </li>
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
