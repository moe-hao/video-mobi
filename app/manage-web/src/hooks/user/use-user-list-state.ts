import { useCallback, useState } from "react";
import type { ManageUserStatusReq, ManageUserStatusResp, UserListResp } from "@lib/common/dto/user.schema";
import http from "@lib/common/utils/http/manage";

export function useUserListState(): {
  userListState: UserListResp;
  fetchUserList: (page: number, size: number, search: string, userStatus?: number) => Promise<UserListResp>;
} {
  const [userListState, setUserListState] = useState<UserListResp>({} as UserListResp);

  const fetchUserList = useCallback(async (page: number = 1, size: number = 20, search: string = '', userStatus?: number) => {
    const query = new URLSearchParams({ page: String(page), size: String(size), search });
    if (userStatus !== undefined) {
      query.set('userStatus', String(userStatus));
    }
    const resp = await http.get<UserListResp>(`/api/user/list?${query.toString()}`);
    setUserListState(resp.data);
    return resp.data;
  }, []);

  return {
    userListState,
    fetchUserList,
  }
}

export function useUpdateUserStatus(): {
  fetchUpdateUserStatus: (req: ManageUserStatusReq) => Promise<ManageUserStatusResp>;
} {
  const fetchUpdateUserStatus = useCallback(async (req: ManageUserStatusReq) => {
    const resp = await http.post<ManageUserStatusResp>('/api/user/update_status', req);
    return resp.data;
  }, []);

  return {
    fetchUpdateUserStatus,
  };
}
