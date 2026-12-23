import { useCallback } from "react";
import type { RetrieveOptionAddReq, RetrieveOptionEditReq, RetrieveOptionListReq, RetrieveOptionListResp } from "@lib/common/dto/retrieve-option.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import http from "@lib/common/utils/http/manage";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: RetrieveOptionListResp = {} as RetrieveOptionListResp;

export function useRetrieveOptionTable(req: RetrieveOptionListReq | null) {
  const key = req ? `/api/member_retrieve/list?${convertURLSearchParams(req)}` : null;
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
    await http.post("/api/member_retrieve/add", req);
  }, []);

  return {
    fetchAddRetrieveOption,
  };
}

export function useEditRetrieveOption(): {
  fetchEditRetrieveOption: (req: RetrieveOptionEditReq) => Promise<void>;
} {
  const fetchEditRetrieveOption = useCallback(async (req: RetrieveOptionEditReq) => {
    await http.post("/api/member_retrieve/edit", req);
  }, []);

  return {
    fetchEditRetrieveOption,
  };
}

export function useDeleteRetrieveOption(): {
  fetchDeleteRetrieveOption: (id: number) => Promise<void>;
} {
  const fetchDeleteRetrieveOption = useCallback(async (id: number) => {
    await http.post("/api/member_retrieve/delete", { id });
  }, []);

  return {
    fetchDeleteRetrieveOption,
  };
}
