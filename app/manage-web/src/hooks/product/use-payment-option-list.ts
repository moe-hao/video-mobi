import { useCallback } from "react";
import type { PaymentOptionAddReq, PaymentOptionContentItem, PaymentOptionDeleteReq, PaymentOptionEditReq, PaymentOptionListReq, PaymentOptionListResp, PaymentOptionListRespItem } from "@lib/common/dto/payment-option.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import http from "@lib/common/utils/http/manage";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY_LIST: PaymentOptionListResp = {} as PaymentOptionListResp;
const EMPTY_ITEMS: PaymentOptionContentItem[] = [];
const EMPTY_NORMAL_LIST: PaymentOptionListRespItem[] = [];

export function usePaymentOptionList(req: PaymentOptionListReq | null) {
  const key = req ? `/api/payment_option/list?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY_LIST);

  return {
    paymentOptionListState: data,
    loading,
    refresh,
  };
}

export function useAddPaymentOption(): {
  fetchAddPaymentOption: (req: PaymentOptionAddReq) => Promise<void>;
} {
  const fetchAddPaymentOption = useCallback(async (req: PaymentOptionAddReq) => {
    await http.post('/api/payment_option/add', req);
  }, []);

  return {
    fetchAddPaymentOption,
  };
}

export function useEditPaymentOption(): {
  fetchEditPaymentOption: (req: PaymentOptionEditReq) => Promise<void>;
} {
  const fetchEditPaymentOption = useCallback(async (req: PaymentOptionEditReq) => {
    await http.post('/api/payment_option/edit', req);
  }, []);

  return {
    fetchEditPaymentOption,
  };
}

export function useDeletePaymentOption(): {
  fetchDeletePaymentOption: (req: PaymentOptionDeleteReq) => Promise<void>;
} {
  const fetchDeletePaymentOption = useCallback(async (req: PaymentOptionDeleteReq) => {
    await http.post('/api/payment_option/delete', req);
  }, []);

  return {
    fetchDeletePaymentOption,
  };
}

export function usePaymentOptionItems(paymentOptionId: number | null) {
  const key = paymentOptionId ? `/api/payment_option/items?paymentOptionId=${paymentOptionId}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY_ITEMS);

  return {
    paymentOptionItems: data,
    loading,
    refresh,
  };
}

export function useNormalPaymentOptionList() {
  const { data, loading, refresh } = useQuery('/api/payment_option/normal_option_list', EMPTY_NORMAL_LIST);

  return {
    normalPaymentOptionList: data,
    loading,
    refresh,
  };
}
