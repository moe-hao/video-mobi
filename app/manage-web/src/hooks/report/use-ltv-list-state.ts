import type { LtvReportListReq, LtvReportListResp } from "@lib/common/dto/ltv-report.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: LtvReportListResp = {} as LtvReportListResp;

export function useLtvListState(req: LtvReportListReq | null) {
  const key = req ? `/api/report/ltv?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    ltvListState: data,
    loading,
    refresh,
  };
}
