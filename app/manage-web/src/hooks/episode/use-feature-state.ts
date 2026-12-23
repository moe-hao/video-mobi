import { useCallback } from "react";
import { convertURLSearchParams } from "@lib/common/utils/param";
import type { CollectionFeatureAddReq, CollectionFeatureEditReq, CollectionFeatureListReq, CollectionFeatureListResp } from "@lib/common/dto/collection-feature.schema";
import http from "@lib/common/utils/http/manage";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: CollectionFeatureListResp = {} as CollectionFeatureListResp;

export function useFeatureState(req: CollectionFeatureListReq | null) {
  const key = req ? `/api/collection_feature/list?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    episodeFeatureListPage: data,
    loading,
    refresh,
  };
}

export function useEditFeatureState(): {
  fetchEpisodeEdit: (req: CollectionFeatureEditReq) => Promise<void>;
} {
  const fetchEpisodeEdit = useCallback(async (req: CollectionFeatureEditReq) => {
    await http.post(`/api/collection_feature/edit`, req);
  }, []);

  return {
    fetchEpisodeEdit,
  };
}

export function useAddFeatureState(): {
  fetchEpisodeAdd: (req: CollectionFeatureAddReq) => Promise<void>;
} {
  const fetchEpisodeAdd = useCallback(async (req: CollectionFeatureAddReq) => {
    await http.post(`/api/collection_feature/add`, req);
  }, []);

  return {
    fetchEpisodeAdd,
  };
}

export function useDeleteFeatureState(): {
  fetchEpisodeDelete: (id: number) => Promise<void>;
} {
  const fetchEpisodeDelete = useCallback(async (id: number) => {
    await http.post(`/api/collection_feature/delete`, { id });
  }, []);

  return {
    fetchEpisodeDelete,
  };
}
