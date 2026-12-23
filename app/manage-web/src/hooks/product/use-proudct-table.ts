import { useCallback } from "react";
import type { ProductAddReq, ProductEditReq, ProductListReq, ProductListResp } from "@lib/common/dto/product.schema";
import { request, searchParams } from "@app/manage-web/utils/request";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: ProductListResp = {} as ProductListResp;

export function useProductTable(req: ProductListReq | null) {
  const key = req ? `/api/product/list?${searchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    productTableState: data,
    loading,
    refresh,
  };
}

export function useAddProduct(): {
  fetchAddProduct: (req: ProductAddReq) => Promise<void>;
} {
  const fetchAddProduct = useCallback(async (req: ProductAddReq) => {
    await request("/api/product/add", { method: 'POST', body: req });
  }, []);

  return {
    fetchAddProduct,
  };
}

export function useEditProduct(): {
  fetchEditProduct: (req: ProductEditReq) => Promise<void>;
} {
  const fetchEditProduct = useCallback(async (req: ProductEditReq) => {
    await request("/api/product/edit", { method: 'POST', body: req });
  }, []);

  return {
    fetchEditProduct,
  };
}
