import type { SkuAddReq, SkuManageListResp, SkuDeleteReq, SkuManageListReq, SkuEditReq } from "@lib/common/dto/sku.schema";
import http from "@lib/common/utils/http/manage";
import { convertURLSearchParams } from "@lib/common/utils/param";
import { useCallback } from "react";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: SkuManageListResp = {} as SkuManageListResp;

export function useSkuList(req: SkuManageListReq | null) {
  const key = req ? `/api/sku/list?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    skuManageListResp: data,
    loading,
    refresh,
  };
}

export function useAddSku(): {
  fetchAddSku: (req: SkuAddReq) => Promise<void>,
} {
  const fetchAddSku = useCallback(async (req: SkuAddReq) => {
    await http.post("/api/sku/add", req);
  }, []);

  return {
    fetchAddSku,
  };
}

export function useEditSku(): {
  fetchEditSku: (req: SkuEditReq) => Promise<void>,
} {
  const fetchEditSku = useCallback(async (req: SkuEditReq) => {
    await http.post("/api/sku/edit", req);
  }, []);

  return {
    fetchEditSku,
  };
}

export function useDeleteSku(): {
  fetchDeleteSku: (req: SkuDeleteReq) => Promise<void>,
} {
  const fetchDeleteSku = useCallback(async (req: SkuDeleteReq) => {
    await http.post("/api/sku/delete", req);
  }, []);

  return {
    fetchDeleteSku,
  };
}
