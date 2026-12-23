import useSWR from "swr";
import { request } from "@app/manage-web/utils/request";

export async function swrFetcher<T>(url: string): Promise<T> {
  const resp = await request<T>(url);
  return resp.data;
}

export function useQuery<T>(key: string | null, fallback: T) {
  const { data, isValidating, mutate } = useSWR<T>(key, swrFetcher, {
    keepPreviousData: true,
  });

  return {
    data: data ?? fallback,
    loading: isValidating,
    refresh: mutate,
  };
}
