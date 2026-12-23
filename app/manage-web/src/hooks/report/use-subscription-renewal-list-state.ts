import type { SubscriptionRenewalReportListReq, SubscriptionRenewalReportListResp } from "@lib/common/dto/subscription-renewal-report.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: SubscriptionRenewalReportListResp = {} as SubscriptionRenewalReportListResp;

export function useSubscriptionRenewalListState(req: SubscriptionRenewalReportListReq | null) {
  const key = req ? `/api/report/subscription_renewal?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    subscriptionRenewalListState: data,
    loading,
    refresh,
  };
}
