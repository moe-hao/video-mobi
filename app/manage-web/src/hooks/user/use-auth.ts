import { useLocation, useNavigate } from "react-router";
import { useEffect } from "react";
import { useAuthStore } from "@app/manage-web/stores/auth-store";
import http from "@lib/common/utils/http/manage";

export const useAuth = () => useAuthStore((state) => state.user);

export function useAuthCheck() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((state) => state.user);
  const fetchUserInfo = useAuthStore((state) => state.fetchUserInfo);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    if (location.pathname === '/user/login') {
      return;
    }

    const checkAuth = async () => {
      try {
        await fetchUserInfo();
      } catch {
        clearAuth();
        navigate('/user/login');
      }
    };
    checkAuth();
  }, [navigate, location.pathname, fetchUserInfo, clearAuth]);

  return { user };
}

export function useAuthLogout(): {
  handleLogout: () => Promise<void>;
} {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const handleLogout = async () => {
    await logout();
    navigate('/user/login');
  }
  return { handleLogout };
}

export function useChangePassword(): {
  fetchChangePassword: (oldPassword: string, newPassword: string) => Promise<void>;
} {
  const fetchChangePassword = async (oldPassword: string, newPassword: string) => {
    await http.post(`/api/auth/change_password`, {
      oldPassword,
      newPassword,
    });
  }
  return { fetchChangePassword };
}
