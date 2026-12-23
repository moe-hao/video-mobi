import { useCallback } from "react";
import type { PaymentOptionAddReq, PaymentOptionContentItem, PaymentOptionDeleteReq, PaymentOptionEditReq, PaymentOptionListReq, PaymentOptionListResp, PaymentOptionListRespItem } from "@lib/common/dto/payment-option.schema";
import { request, searchParams } from "@app/manage-web/utils/request";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY_LIST: PaymentOptionListResp = {} as PaymentOptionListResp;
const EMPTY_ITEMS: PaymentOptionContentItem[] = [];
const EMPTY_NORMAL_LIST: PaymentOptionListRespItem[] = [];

export function usePaymentOptionList(req: PaymentOptionListReq | null) {
  const key = req ? `/api/payment_option/list?${searchParams(req)}` : null;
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
    await request('/api/payment_option/add', { method: 'POST', body: req });
  }, []);

  return {
    fetchAddPaymentOption,
  };
}

export function useEditPaymentOption(): {
  fetchEditPaymentOption: (req: PaymentOptionEditReq) => Promise<void>;
} {
  const fetchEditPaymentOption = useCallback(async (req: PaymentOptionEditReq) => {
    await request('/api/payment_option/edit', { method: 'POST', body: req });
  }, []);

  return {
    fetchEditPaymentOption,
  };
}

export function useDeletePaymentOption(): {
  fetchDeletePaymentOption: (req: PaymentOptionDeleteReq) => Promise<void>;
} {
  const fetchDeletePaymentOption = useCallback(async (req: PaymentOptionDeleteReq) => {
    await request('/api/payment_option/delete', { method: 'POST', body: req });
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
