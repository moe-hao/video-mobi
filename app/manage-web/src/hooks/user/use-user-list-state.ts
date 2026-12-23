import { useCallback } from "react";
import type { ManageUserStatusReq, ManageUserStatusResp, UserListResp } from "@lib/common/dto/user.schema";
import http from "@lib/common/utils/http/manage";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: UserListResp = {} as UserListResp;

export interface UserListParams {
  page: number;
  size: number;
  search: string;
  userStatus?: number;
}

export function useUserListState(params: UserListParams | null) {
  let key: string | null = null;
  if (params) {
    const query = new URLSearchParams({
      page: String(params.page),
      size: String(params.size),
      search: params.search,
    });
    if (params.userStatus !== undefined) {
      query.set('userStatus', String(params.userStatus));
    }
    key = `/api/user/list?${query.toString()}`;
  }

  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    userListState: data,
    loading,
    refresh,
  };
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
