import type { OrderListReq, OrderListResp } from "@lib/common/dto/order.schema";
import { searchParams } from "@app/manage-web/utils/request";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: OrderListResp = {} as OrderListResp;

export function useOrderListState(req: OrderListReq | null) {
  const key = req ? `/api/order/list?${searchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    orderListState: data,
    loading,
    refresh,
  };
}
