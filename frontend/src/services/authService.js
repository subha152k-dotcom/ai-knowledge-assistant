import api from "../api/api";
import { ENDPOINTS } from "../api/endpoints";

export const registerUser = async (userData) => {
  const response = await api.post(ENDPOINTS.REGISTER, userData);
  return response.data;
};

export const loginUser = async (userData) => {

  console.log(userData);
  
  const formData = new URLSearchParams();

  formData.append("username", userData.email);
  formData.append("password", userData.password);

  const response = await api.post(
    ENDPOINTS.LOGIN,
    formData,
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  return response.data;
};