import api from "../api/api";

export const getAdminOverview = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/admin/overview",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};