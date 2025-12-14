import apiClient from "./axiosInstance";

export const getDriverTrips = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await apiClient.get("/trips/my-trips", config);
  return response.data;
};
