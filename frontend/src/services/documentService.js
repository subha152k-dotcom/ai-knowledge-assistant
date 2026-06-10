import api from "../api/api";

export const getDocuments = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/documents", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};