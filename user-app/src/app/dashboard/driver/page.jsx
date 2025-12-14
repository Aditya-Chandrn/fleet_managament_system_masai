import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { getDriverTrips } from "@/services/trips";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

export default async function DriverDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "driver") {
    redirect("/login");
  }

  let trips = [];
  try {
    trips = await getDriverTrips(session.user.accessToken);
  } catch (e) {
    // console.log(e); // Silent fail for demo if endpoint doesn't exist yet
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">My Trips</h1>
      <div className="bg-white rounded shadow overflow-hidden">
        {trips.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No active trips assigned.
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Trip ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {trips.map((trip) => (
                <tr key={trip._id}>
                  <td className="px-6 py-4 whitespace-nowrap">{trip._id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                      {trip.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="text-blue-600 hover:text-blue-900">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
