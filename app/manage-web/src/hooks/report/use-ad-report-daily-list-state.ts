import type { AdReportDailyListReq, AdReportDailyListResp } from "@lib/common/dto/ad-report-daily.schema";
import { searchParams } from "@app/manage-web/utils/request";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: AdReportDailyListResp = {} as AdReportDailyListResp;

export function useAdReportDailyListState(req: AdReportDailyListReq | null) {
  const key = req ? `/api/report/daily_list?${searchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    adReportDailyListState: data,
    loading,
    refresh,
  };
}
