import type { VideoConfigUnlockReq, VideoListReq, VideoListResp } from "@lib/common/dto/video.schema";
import http from "@lib/common/utils/http/manage";
import { convertURLSearchParams } from "@lib/common/utils/param";
import { useCallback } from "react";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: VideoListResp = {} as VideoListResp;

export function useVideoState(req: VideoListReq | null) {
  const key = req ? `/api/collection_video/list?${convertURLSearchParams(req)}` : null;
  const { data, loading, refresh } = useQuery(key, EMPTY);

  return {
    videoListPage: data,
    loading,
    refresh,
  };
}

export function useEpisodeVideoState(): {
  fetchSyncEpisodeVideo: (collectionId: number) => Promise<void>;
} {
  const fetchSyncEpisodeVideo = useCallback(async (collectionId: number) => {
    await http.post('/api/collection_video/sync', { collectionId: collectionId });
  }, []);

  return {
    fetchSyncEpisodeVideo,
  };
}

export function useDownloadEpisodeState(): {
  fetchDownloadEpisodeVideo: (collectionId: number) => Promise<void>;
} {
  const fetchDownloadEpisodeVideo = useCallback(async (collectionId: number) => {
    await http.post('/api/collection_video/download_video', { collectionId: collectionId });
  }, []);

  return {
    fetchDownloadEpisodeVideo,
  };
}

export function useConfigUnlockEpisodeState(): {
  fetchConfigUnlockEpisodeVideo: (req: VideoConfigUnlockReq) => Promise<void>;
} {
  const fetchConfigUnlockEpisodeVideo = useCallback(async (req: VideoConfigUnlockReq) => {
    await http.post('/api/collection_video/config_unlock', req);
  }, []);

  return {
    fetchConfigUnlockEpisodeVideo,
  };
}
