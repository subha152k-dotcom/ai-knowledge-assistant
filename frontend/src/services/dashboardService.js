import api from "../api/api";

export const getDashboardStats = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/analytics/dashboard",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};