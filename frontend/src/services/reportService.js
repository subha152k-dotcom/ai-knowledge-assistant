import api from "../api/api";

export const getReportSummary = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/reports/summary",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};