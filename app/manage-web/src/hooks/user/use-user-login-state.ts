import { useAuthStore } from "@app/manage-web/stores/auth-store";
import { useCallback } from "react";

export function useUserLoginState(): {
  fetchUserLogin: (username: string, password: string) => Promise<void>;
} {
  const login = useAuthStore((state) => state.login);

  const fetchUserLogin = useCallback(async (username: string, password: string) => {
    await login(username, password);
  }, [login]);

  return {
    fetchUserLogin,
  }
}
