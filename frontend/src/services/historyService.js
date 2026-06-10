import api from "../api/api";

export const getChatHistory = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get(
    "/chat/history",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};