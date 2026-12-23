import type { SkuAddReq, SkuManageListResp, SkuDeleteReq, SkuManageListReq, SkuEditReq } from "@lib/common/dto/sku.schema";
import { request, searchParams } from "@app/manage-web/utils/request";
import { useCallback } from "react";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: SkuManageListResp = {} as SkuManageListResp;

export function useSkuList(req: SkuManageListReq | null) {
  const key = req ? `/api/sku/list?${searchParams(req)}` : null;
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
    await request("/api/sku/add", { method: 'POST', body: req });
  }, []);

  return {
    fetchAddSku,
  };
}

export function useEditSku(): {
  fetchEditSku: (req: SkuEditReq) => Promise<void>,
} {
  const fetchEditSku = useCallback(async (req: SkuEditReq) => {
    await request("/api/sku/edit", { method: 'POST', body: req });
  }, []);

  return {
    fetchEditSku,
  };
}

export function useDeleteSku(): {
  fetchDeleteSku: (req: SkuDeleteReq) => Promise<void>,
} {
  const fetchDeleteSku = useCallback(async (req: SkuDeleteReq) => {
    await request("/api/sku/delete", { method: 'POST', body: req });
  }, []);

  return {
    fetchDeleteSku,
  };
}
