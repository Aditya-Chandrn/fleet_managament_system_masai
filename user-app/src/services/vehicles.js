import apiClient from "./axiosInstance";

export const getOwnerVehicles = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await apiClient.get("/vehicles/my-vehicles", config);
  return response.data;
};

export const getAllVehicles = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await apiClient.get("/vehicles", config);
  return response.data;
};

export const createVehicle = async (vehicleData, token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await apiClient.post("/vehicles", vehicleData, config);
  return response.data;
};
