import { useCallback } from "react";
import type { ProductAddReq, ProductEditReq, ProductListReq, ProductListResp } from "@lib/common/dto/product.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import http from "@lib/common/utils/http/manage";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: ProductListResp = {} as ProductListResp;

export function useProductTable(req: ProductListReq | null) {
  const key = req ? `/api/product/list?${convertURLSearchParams(req)}` : null;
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
    await http.post("/api/product/add", req);
  }, []);

  return {
    fetchAddProduct,
  };
}

export function useEditProduct(): {
  fetchEditProduct: (req: ProductEditReq) => Promise<void>;
} {
  const fetchEditProduct = useCallback(async (req: ProductEditReq) => {
    await http.post("/api/product/edit", req);
  }, []);

  return {
    fetchEditProduct,
  };
}
