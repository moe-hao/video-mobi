import { useCallback } from "react";
import type { RetrieveOptionAddReq, RetrieveOptionEditReq, RetrieveOptionListReq, RetrieveOptionListResp } from "@lib/common/dto/retrieve-option.schema";
import { request, searchParams } from "@app/manage-web/utils/request";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: RetrieveOptionListResp = {} as RetrieveOptionListResp;

export function useRetrieveOptionTable(req: RetrieveOptionListReq | null) {
  const key = req ? `/api/member_retrieve/list?${searchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    retrieveOptionTableState: data,
    loading,
    refresh,
  };
}

export function useAddRetrieveOption(): {
  fetchAddRetrieveOption: (req: RetrieveOptionAddReq) => Promise<void>;
} {
  const fetchAddRetrieveOption = useCallback(async (req: RetrieveOptionAddReq) => {
    await request("/api/member_retrieve/add", { method: 'POST', body: req });
  }, []);

  return {
    fetchAddRetrieveOption,
  };
}

export function useEditRetrieveOption(): {
  fetchEditRetrieveOption: (req: RetrieveOptionEditReq) => Promise<void>;
} {
  const fetchEditRetrieveOption = useCallback(async (req: RetrieveOptionEditReq) => {
    await request("/api/member_retrieve/edit", { method: 'POST', body: req });
  }, []);

  return {
    fetchEditRetrieveOption,
  };
}

export function useDeleteRetrieveOption(): {
  fetchDeleteRetrieveOption: (id: number) => Promise<void>;
} {
  const fetchDeleteRetrieveOption = useCallback(async (id: number) => {
    await request("/api/member_retrieve/delete", { method: 'POST', body: { id } });
  }, []);

  return {
    fetchDeleteRetrieveOption,
  };
}
