import { useMutation } from "@tanstack/react-query";

import * as authApi from "../api/auth.api";

export const useRegister = () => {
  return useMutation({
    mutationFn: authApi.register,
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: authApi.login,
  });
};