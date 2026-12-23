import type { VideoPreviewReq, VideoPreviewResp } from "@lib/common/dto/video.schema";
import { request } from "@app/manage-web/utils/request";
import { useCallback } from "react";

export function useVideoPreview(): {
  fetchPreview(req: VideoPreviewReq): Promise<VideoPreviewResp>
} {
  const fetchPreview = useCallback(async (req: VideoPreviewReq) => {
    const result = await request<VideoPreviewResp>('/api/collection_video/preview', { method: 'POST', body: req });
    return result.data;
  }, []);

  return { fetchPreview };
}
