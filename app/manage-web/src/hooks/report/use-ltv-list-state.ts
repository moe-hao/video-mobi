import type { LtvReportListReq, LtvReportListResp } from "@lib/common/dto/ltv-report.schema";
import { searchParams } from "@app/manage-web/utils/request";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: LtvReportListResp = {} as LtvReportListResp;

export function useLtvListState(req: LtvReportListReq | null) {
  const key = req ? `/api/report/ltv?${searchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    ltvListState: data,
    loading,
    refresh,
  };
}
