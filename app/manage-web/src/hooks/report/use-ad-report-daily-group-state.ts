import type { AdReportDailyGroupReq, AdReportDailyGroupResp } from "@lib/common/dto/ad-report-daily.schema";
import { searchParams } from "@app/manage-web/utils/request";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: AdReportDailyGroupResp = {} as AdReportDailyGroupResp;

export function useAdReportDailyGroupState(req: AdReportDailyGroupReq | null) {
  const key = req ? `/api/report/daily_group?${searchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    adReportDailyGroupState: data,
    loading,
    refresh,
  };
}
