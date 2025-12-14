import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { getAllVehicles } from "@/services/vehicles";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

export default async function CustomerDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "customer") {
    redirect("/login");
  }

  let vehicles = [];
  try {
    // Reusing the service, assuming specific endpoint for available cars
    vehicles = await getAllVehicles(session.user.accessToken);
  } catch (e) {
    console.error(e);
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Available Vehicles</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vehicles.map((v) => (
          <div
            key={v._id}
            className="bg-white p-6 rounded shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-bold">{v.model}</h2>
            <p className="text-gray-600">${v.pricePerKm} / km</p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
