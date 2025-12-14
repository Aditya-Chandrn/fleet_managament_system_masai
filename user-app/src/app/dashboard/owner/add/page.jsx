"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createVehicle } from "@/services/vehicles"; // We created this service earlier
import { useSession } from "next-auth/react";

export default function AddVehicle() {
  const router = useRouter();
  const { data: session } = useSession();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    if (!session) return;

    try {
      // Call the API service
      await createVehicle(
        {
          model: data.model,
          plateNumber: data.plateNumber,
          pricePerKm: Number(data.pricePerKm),
        },
        session.user.accessToken
      );

      // Redirect back to dashboard on success
      router.push("/dashboard/owner");
      router.refresh(); // Refresh data on dashboard
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add vehicle");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6">Add New Vehicle</h1>

        {error && (
          <p className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Model */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Vehicle Model
            </label>
            <input
              {...register("model", { required: "Model is required" })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="e.g. Toyota Camry"
            />
            {errors.model && (
              <p className="text-red-500 text-xs mt-1">
                {errors.model.message}
              </p>
            )}
          </div>

          {/* Plate Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Plate Number
            </label>
            <input
              {...register("plateNumber", {
                required: "Plate Number is required",
              })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="e.g. MH-12-AB-1234"
            />
            {errors.plateNumber && (
              <p className="text-red-500 text-xs mt-1">
                {errors.plateNumber.message}
              </p>
            )}
          </div>

          {/* Price Per KM */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Price per KM ($)
            </label>
            <input
              type="number"
              step="0.01"
              {...register("pricePerKm", {
                required: "Price is required",
                min: 1,
              })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="10"
            />
            {errors.pricePerKm && (
              <p className="text-red-500 text-xs mt-1">
                {errors.pricePerKm.message}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="w-1/2 py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-1/2 py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400"
            >
              {isSubmitting ? "Adding..." : "Add Vehicle"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
