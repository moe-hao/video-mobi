import type { AdReportDailySummaryReq, AdReportDailySummaryResp } from "@lib/common/dto/ad-report-daily.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: AdReportDailySummaryResp = {} as AdReportDailySummaryResp;

export function useAdReportDailySummaryState(req: AdReportDailySummaryReq | null) {
  const key = req ? `/api/report/daily_summary?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    adReportDailySummaryState: data,
    loading,
    refresh,
  };
}
