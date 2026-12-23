import type { SubscriptionListReq, SubscriptionListResp } from "@lib/common/dto/subscription.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: SubscriptionListResp = {} as SubscriptionListResp;

export function useSubscriptionListState(req: SubscriptionListReq | null) {
  const key = req ? `/api/subscription/list?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    subscriptionListState: data,
    loading,
    refresh,
  };
}
