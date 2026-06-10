import api from "../api/api";

export const downloadDocument = async (id) => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    `/documents/download/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      responseType: "blob",
    }
  );

  return response;
};