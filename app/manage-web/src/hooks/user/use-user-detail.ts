import type { ManageUserDetailResp, ManageUserWatchHistoryResp, ManageUserCoinHistoryResp, ManageUserHistoryReq } from "@lib/common/dto/user.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY_DETAIL: ManageUserDetailResp = {} as ManageUserDetailResp;
const EMPTY_WATCH: ManageUserWatchHistoryResp = {} as ManageUserWatchHistoryResp;
const EMPTY_COIN: ManageUserCoinHistoryResp = {} as ManageUserCoinHistoryResp;

export function useUserDetail(userId: number | null) {
  const key = userId ? `/api/user/detail?userId=${userId}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY_DETAIL);

  return {
    userDetailState: data,
    loading,
    refresh,
  };
}

export function useUserWatchHistory(req: ManageUserHistoryReq | null) {
  const key = req ? `/api/user/watch_history?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY_WATCH);

  return {
    watchHistoryState: data,
    loading,
    refresh,
  };
}

export function useUserCoinHistory(req: ManageUserHistoryReq | null) {
  const key = req ? `/api/user/coin_history?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY_COIN);

  return {
    coinHistoryState: data,
    loading,
    refresh,
  };
}
