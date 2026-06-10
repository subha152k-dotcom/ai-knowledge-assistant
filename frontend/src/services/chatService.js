import api from "../api/api";

export const askQuestion = async (question) => {
  const token = localStorage.getItem("token");

  const response = await api.post(
    "/chat/ask",
    { question },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};