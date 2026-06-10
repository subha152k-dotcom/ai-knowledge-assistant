import api from "../api/api";

export const searchDocuments = async (keyword) => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    `/search/?keyword=${keyword}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};