import type { DisputeOrderResp } from "@lib/common/dto/order.schema";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: DisputeOrderResp = {} as DisputeOrderResp;

export function useDisputeOrderState(search: string | null) {
  const key = search ? `/api/order/dispute_order?search=${encodeURIComponent(search)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    disputeOrderState: data,
    loading,
    refresh,
  };
}
