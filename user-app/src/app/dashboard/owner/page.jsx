import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { getOwnerVehicles } from "@/services/vehicles"; // Service Call
import Link from "next/link";
import { authOptions } from "@/pages/api/auth/[...nextauth]"; // Import auth options

export default async function OwnerDashboard() {
  // 1. Get Session
  const session = await getServerSession(authOptions);

  // 2. Protect Route
  if (!session || session.user.role !== "owner") {
    redirect("/login");
  }

  // 3. Fetch Data using Service
  let vehicles = [];
  try {
    vehicles = await getOwnerVehicles(session.user.accessToken);
  } catch (error) {
    console.error("Failed to fetch vehicles", error);
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Owner Dashboard</h1>

        {/* --- CHANGE THIS BUTTON --- */}
        <Link
          href="/dashboard/owner/add"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          + Add Vehicle
        </Link>
        {/* --------------------------- */}
      </div>

      {vehicles.length === 0 ? (
        <p className="text-gray-500">
          No vehicles found. Add one to get started!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((v) => (
            <div
              key={v._id}
              className="bg-white p-6 rounded-lg shadow border border-gray-200"
            >
              <h3 className="text-xl font-bold mb-2">{v.model}</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p>
                  Plate: <span className="font-mono">{v.plateNumber}</span>
                </p>
                <p>Rate: ${v.pricePerKm}/km</p>
                <span
                  className={`inline-block px-2 py-1 text-xs rounded-full mt-2 ${
                    v.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {v.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
