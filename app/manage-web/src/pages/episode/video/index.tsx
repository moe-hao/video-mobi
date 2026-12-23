import { Button, Spinner, Table } from "@heroui/react";
import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import SyncButton from "./sync-button";
import DownloadButton from "./download-button";
import type { VideoListReq } from "@lib/common/dto/video.schema";
import TablePagination from "@app/manage-web/components/pagination/pagination";
import type { CollectionPublishReq } from "@lib/common/dto/collection.schema";
import { PublishStatus } from "@lib/common/consts/collection";
import { useChangePublishState, useDownloadEpisodeState, useEpisodeVideoState, useVideoState } from "@app/manage-web/hooks/episode";
import { PreviewButton } from "./preview-button";
import ConfigUnlockButton from "./config-unlock-button";
import UploadButton from "./upload-button";

export default function EpisodeVideo() {
  const [searchParams] = useSearchParams();
  const collectionId = Number(searchParams.get('collectionId'));

  const [videoListReq, setVideoListReq] = useState<VideoListReq>(() => ({
    page: 1,
    size: 20,
    collectionId: collectionId,
  }));

  const { videoListPage, refresh: refreshVideoList } = useVideoState(videoListReq);
  const { fetchSyncEpisodeVideo } = useEpisodeVideoState();
  const { fetchDownloadEpisodeVideo } = useDownloadEpisodeState();
  const { fetchEpisodeChangePublish } = useChangePublishState();

  const [isClickChangePublish, setIsClickChangePublish] = useState(false);

  const handleSyncEpisodeVideo = useCallback(async () => {
    await fetchSyncEpisodeVideo(collectionId);
    await refreshVideoList();
  }, [collectionId, fetchSyncEpisodeVideo, refreshVideoList]);

  const handleDownloadEpisodeVideo = useCallback(async () => {
    await fetchDownloadEpisodeVideo(collectionId);
    await refreshVideoList();
  }, [collectionId, fetchDownloadEpisodeVideo, refreshVideoList]);

  const handleSuccess = useCallback(async () => {
    await refreshVideoList();
  }, [refreshVideoList]);

  const handleChangePublishState = useCallback(async (req: CollectionPublishReq) => {
    setIsClickChangePublish(true);
    try {
      await fetchEpisodeChangePublish(req);
      await refreshVideoList();
    } finally {
      setIsClickChangePublish(false);
    }
  }, [fetchEpisodeChangePublish, refreshVideoList]);

  const handlePublish = useCallback(() => {
    if (videoListPage.publishStatus === PublishStatus.Unpublished) {
      void handleChangePublishState({ id: collectionId, publishStatus: PublishStatus.Published });
    } else {
      void handleChangePublishState({ id: collectionId, publishStatus: PublishStatus.Unpublished });
    }
  }, [collectionId, handleChangePublishState, videoListPage.publishStatus]);

  const handlePageChange = useCallback((page: number) => {
    setVideoListReq((prev) => ({ ...prev, page }));
  }, []);

  const page = useMemo(() => videoListReq.page || 1, [videoListReq.page]);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-bold">剧集详情: [ {videoListPage.collectionBizId || ''} ] {videoListPage.collectionName || ''}</div>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4">
        <ConfigUnlockButton collectionId={collectionId} />
        <UploadButton
          collectionBizId={videoListPage.collectionBizId || ''}
          onClose={handleSuccess}
        />
        <div className="flex-1"></div>
        {
          videoListPage.publishStatus === PublishStatus.Unpublished ? (
            <Button
              variant="primary" size="sm" isPending={isClickChangePublish}
              onClick={handlePublish}>
              {isClickChangePublish && <Spinner color="current" size="sm" />}
              上架全部剧集
            </Button>
          ) : (
            <Button
              variant="danger-soft" size="sm" isPending={isClickChangePublish}
              onClick={handlePublish}>
              {isClickChangePublish && <Spinner color="current" size="sm" />}
              下架全部剧集
            </Button>
          )
        }
        {videoListPage.total === 0 &&
          <SyncButton onConfirm={handleSyncEpisodeVideo} onSuccess={handleSuccess} />
        }
        <DownloadButton onConfirm={handleDownloadEpisodeVideo} onSuccess={handleSuccess} />
      </div>
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="collection-video" className="mobile-stack min-w-[600px]">
            <Table.Header>
              <Table.Column>ID</Table.Column>
              <Table.Column isRowHeader>集数</Table.Column>
              <Table.Column>VID</Table.Column>
              <Table.Column>付费集</Table.Column>
              <Table.Column>解锁金币</Table.Column>
              <Table.Column>存储位置</Table.Column>
              <Table.Column>状态</Table.Column>
              <Table.Column>创建日期</Table.Column>
              <Table.Column>更新日期</Table.Column>
              <Table.Column>操作</Table.Column>
            </Table.Header>
            <Table.Body>
              {
                videoListPage.list?.map(item => (
                  <Table.Row key={item.id}>
                    <Table.Cell>{item.id}</Table.Cell>
                    <Table.Cell>{item.epNum}</Table.Cell>
                    <Table.Cell>{item.vid}</Table.Cell>
                    <Table.Cell>{item.epNum > videoListPage.collectionCutPoint || 0 ? '付费' : '免费'}</Table.Cell>
                    <Table.Cell>{item.unlockCoinNum}</Table.Cell>
                    <Table.Cell>{item.storage}</Table.Cell>
                    <Table.Cell>{item.uploadStatus}</Table.Cell>
                    <Table.Cell>{item.createTime}</Table.Cell>
                    <Table.Cell>{item.updateTime}</Table.Cell>
                    <Table.Cell>
                      <PreviewButton id={item.id} />
                    </Table.Cell>
                  </Table.Row>
                ))
              }
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
      <TablePagination
        page={page}
        size={videoListReq.size || 20}
        total={videoListPage.total || 0}
        onPageChange={handlePageChange}
      />
    </div>
  )
}
