import type { VideoConfigUnlockReq, VideoListReq, VideoListResp } from "@lib/common/dto/video.schema";
import { request, searchParams } from "@app/manage-web/utils/request";
import { useCallback } from "react";
import { useQuery } from "@app/manage-web/utils/swr";

const EMPTY: VideoListResp = {} as VideoListResp;

export function useVideoState(req: VideoListReq | null) {
  const key = req ? `/api/collection_video/list?${searchParams(req)}` : null;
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
    await request('/api/collection_video/sync', { method: 'POST', body: { collectionId: collectionId } });
  }, []);

  return {
    fetchSyncEpisodeVideo,
  };
}

export function useDownloadEpisodeState(): {
  fetchDownloadEpisodeVideo: (collectionId: number) => Promise<void>;
} {
  const fetchDownloadEpisodeVideo = useCallback(async (collectionId: number) => {
    await request('/api/collection_video/download_video', { method: 'POST', body: { collectionId: collectionId } });
  }, []);

  return {
    fetchDownloadEpisodeVideo,
  };
}

export function useConfigUnlockEpisodeState(): {
  fetchConfigUnlockEpisodeVideo: (req: VideoConfigUnlockReq) => Promise<void>;
} {
  const fetchConfigUnlockEpisodeVideo = useCallback(async (req: VideoConfigUnlockReq) => {
    await request('/api/collection_video/config_unlock', { method: 'POST', body: req });
  }, []);

  return {
    fetchConfigUnlockEpisodeVideo,
  };
}
