import type { CollectionAddReq, CollectionEditReq, CollectionPublishReq, CollectionTableListReq, CollectionTableListResp } from "@lib/common/dto/collection.schema";
import { request, searchParams } from "@app/manage-web/utils/request";
import { useCallback } from "react";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: CollectionTableListResp = {} as CollectionTableListResp;

export function useEpisodeState(req: CollectionTableListReq | null) {
  const key = req ? `/api/collection/list?${searchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    episodeListState: data,
    loading,
    refresh,
  };
}

export function useCreateEpisodeState(): {
  fetchEpisodeAdd: (state: CollectionAddReq) => Promise<void>;
} {

  const fetchEpisodeAdd = useCallback(async (state: CollectionAddReq) => {
    await request(`/api/collection/add`, { method: 'POST', body: state });
  }, []);

  return {
    fetchEpisodeAdd,
  }
}

export function useEditEpisodeState(): {
  fetchEpisodeEdit: (state: CollectionEditReq) => Promise<void>;
} {

  const fetchEpisodeEdit = useCallback(async (state: CollectionEditReq) => {
    await request(`/api/collection/edit`, { method: 'POST', body: state });
  }, []);

  return {
    fetchEpisodeEdit,
  }
}


export function useDeleteEpisodeState(): {
  fetchEpisodeDelete: (id: number) => Promise<void>;
} {

  const fetchEpisodeDelete = useCallback(async (id: number) => {
    await request(`/api/collection/delete`, { method: 'POST', body: { id } });
  }, []);

  return {
    fetchEpisodeDelete,
  }
}

export function useChangePublishState(): {
  fetchEpisodeChangePublish: (req: CollectionPublishReq) => Promise<void>;
} {
  const fetchEpisodeChangePublish = useCallback(async (req: CollectionPublishReq) => {
    await request(`/api/collection/update_publish_status`, { method: 'POST', body: req });
  }, []);

  return {
    fetchEpisodeChangePublish,
  }
}
