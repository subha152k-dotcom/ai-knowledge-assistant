import api from "../api/api";

export const deleteDocument = async (id) => {
  const token = localStorage.getItem("token");

  const response = await api.delete(
    `/documents/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};