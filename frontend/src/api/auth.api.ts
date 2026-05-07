import { axiosInstance } from "./axios";

type AuthData = {
  email: string;
  password: string;
};

export const register = async (
  data: AuthData
) => {
  const response = await axiosInstance.post(
    "/auth/register",
    data
  );

  return response.data;
};

export const login = async (
  data: AuthData
) => {
  const response = await axiosInstance.post(
    "/auth/login",
    data
  );

  return response.data;
};