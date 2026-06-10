import api from "../api/api";

export const getAuditLogs = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/audit/",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};