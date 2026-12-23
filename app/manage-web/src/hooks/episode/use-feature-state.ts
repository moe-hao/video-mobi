import { useCallback } from "react";
import type { CollectionFeatureAddReq, CollectionFeatureEditReq, CollectionFeatureListReq, CollectionFeatureListResp } from "@lib/common/dto/collection-feature.schema";
import { request, searchParams } from "@app/manage-web/utils/request";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: CollectionFeatureListResp = {} as CollectionFeatureListResp;

export function useFeatureState(req: CollectionFeatureListReq | null) {
  const key = req ? `/api/collection_feature/list?${searchParams(req)}` : null;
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
    await request(`/api/collection_feature/edit`, { method: 'POST', body: req });
  }, []);

  return {
    fetchEpisodeEdit,
  };
}

export function useAddFeatureState(): {
  fetchEpisodeAdd: (req: CollectionFeatureAddReq) => Promise<void>;
} {
  const fetchEpisodeAdd = useCallback(async (req: CollectionFeatureAddReq) => {
    await request(`/api/collection_feature/add`, { method: 'POST', body: req });
  }, []);

  return {
    fetchEpisodeAdd,
  };
}

export function useDeleteFeatureState(): {
  fetchEpisodeDelete: (id: number) => Promise<void>;
} {
  const fetchEpisodeDelete = useCallback(async (id: number) => {
    await request(`/api/collection_feature/delete`, { method: 'POST', body: { id } });
  }, []);

  return {
    fetchEpisodeDelete,
  };
}
