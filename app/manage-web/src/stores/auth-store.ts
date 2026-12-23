import { create } from "zustand";
import type { AdminInfoResp, AdminLoginResp } from "@lib/common/dto/admin.schema";
import { request } from "@app/manage-web/utils/request";

const TokenKey = 'token';
const UserKey = 'user';

interface ApiResult<T> {
  code: number;
  message?: string;
  data?: T;
}

function readStoredToken(): string | null {
  const token = localStorage.getItem(TokenKey);
  if (!token || token === 'undefined' || token === 'null') {
    localStorage.removeItem(TokenKey);
    return null;
  }
  return token;
}

function readStoredUser(): AdminInfoResp | null {
  try {
    const raw = localStorage.getItem(UserKey);
    return raw ? (JSON.parse(raw) as AdminInfoResp) : null;
  } catch {
    localStorage.removeItem(UserKey);
    return null;
  }
}

interface AuthState {
  token: string | null;
  user: AdminInfoResp | null;
  fetchUserInfo: () => Promise<void>;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: readStoredToken(),
  user: readStoredUser(),

  fetchUserInfo: async () => {
    const resp = await request<AdminInfoResp>(`/api/auth/info`) as unknown as ApiResult<AdminInfoResp>;
    if (resp.code !== 0 || !resp.data?.username) {
      throw new Error(resp.message || '获取用户信息失败');
    }
    localStorage.setItem(UserKey, JSON.stringify(resp.data));
    set({ user: resp.data });
  },

  login: async (username: string, password: string) => {
    const resp = await request<AdminLoginResp>(`/api/auth/login`, { method: 'POST', body: { username, password } }) as unknown as ApiResult<AdminLoginResp>;
    const token = resp.data?.token;
    if (resp.code !== 0 || !token) {
      throw new Error(resp.message || '登录失败');
    }
    localStorage.setItem(TokenKey, token);
    set({ token });
  },

  logout: async () => {
    await request(`/api/auth/logout`, { method: 'POST' });
    localStorage.removeItem(TokenKey);
    localStorage.removeItem(UserKey);
    set({ token: null, user: null });
  },

  clearAuth: () => {
    localStorage.removeItem(TokenKey);
    localStorage.removeItem(UserKey);
    set({ token: null, user: null });
  },
}));
