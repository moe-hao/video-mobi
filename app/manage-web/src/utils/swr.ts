import useSWR from "swr";
import http from "@lib/common/utils/http/manage";

export async function swrFetcher<T>(url: string): Promise<T> {
  const resp = await http.get<T>(url);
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
