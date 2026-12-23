import type { ProductListRespItem } from "@lib/common/dto/product.schema";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: ProductListRespItem[] = [];

export function useProductList() {
  const { data, loading, refresh } = useQuery('/api/product/all', EMPTY);

  return {
    productList: data,
    loading,
    refresh,
  };
}
