import type { OrderListReq, OrderListResp } from "@lib/common/dto/order.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: OrderListResp = {} as OrderListResp;

export function useOrderListState(req: OrderListReq | null) {
  const key = req ? `/api/order/list?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    orderListState: data,
    loading,
    refresh,
  };
}
