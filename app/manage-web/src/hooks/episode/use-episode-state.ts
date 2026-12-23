import type { CollectionAddReq, CollectionEditReq, CollectionPublishReq, CollectionTableListReq, CollectionTableListResp } from "@lib/common/dto/collection.schema";
import { convertURLSearchParams } from "@lib/common/utils/param";
import http from "@lib/common/utils/http/manage";
import { useCallback } from "react";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: CollectionTableListResp = {} as CollectionTableListResp;

export function useEpisodeState(req: CollectionTableListReq | null) {
  const key = req ? `/api/collection/list?${convertURLSearchParams(req)}` : null;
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
    await http.post(`/api/collection/add`, state);
  }, []);

  return {
    fetchEpisodeAdd,
  }
}

export function useEditEpisodeState(): {
  fetchEpisodeEdit: (state: CollectionEditReq) => Promise<void>;
} {

  const fetchEpisodeEdit = useCallback(async (state: CollectionEditReq) => {
    await http.post(`/api/collection/edit`, state);
  }, []);

  return {
    fetchEpisodeEdit,
  }
}


export function useDeleteEpisodeState(): {
  fetchEpisodeDelete: (id: number) => Promise<void>;
} {

  const fetchEpisodeDelete = useCallback(async (id: number) => {
    await http.post(`/api/collection/delete`, { id });
  }, []);

  return {
    fetchEpisodeDelete,
  }
}

export function useChangePublishState(): {
  fetchEpisodeChangePublish: (req: CollectionPublishReq) => Promise<void>;
} {
  const fetchEpisodeChangePublish = useCallback(async (req: CollectionPublishReq) => {
    await http.post(`/api/collection/update_publish_status`, req);
  }, []);

  return {
    fetchEpisodeChangePublish,
  }
}
