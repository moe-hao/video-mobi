import { Button, Input, Link, Spinner, Table } from "@heroui/react";
import { useCallback, useState } from "react";
import { Xmark } from "@gravity-ui/icons";
import EditModalButton from "./edit-modal-button";
import CreateModalButton from "./create-modal-button";
import { useNavigate, useSearchParams } from "react-router";
import type { CollectionPublishReq, CollectionTableListReq } from "@lib/common/dto/collection.schema";
import type { Language } from "@lib/common/consts/region";
import { CollectionType, PublishStatus } from "@lib/common/consts/collection";
import LanguageSelect from "@app/manage-web/components/language-select";
import DeleteButton from "@app/manage-web/components/delete-button";
import { useChangePublishState, useDeleteEpisodeState, useEpisodeState } from "@app/manage-web/hooks/episode";
import TablePagination from "@app/manage-web/components/pagination/pagination";
import CollectionTypeSelect from "@app/manage-web/components/collection-type-select/collection-type-select";
import PublishStatusSelect from "@app/manage-web/components/collection-type-select/publish-status-select";
import { useEnterSearch } from "@app/manage-web/utils/enter-search";

export default function EpisodeList() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const { fetchEpisodeDelete } = useDeleteEpisodeState();
  const { fetchEpisodeChangePublish } = useChangePublishState();

  const [collectionTableListReq, setCollectionTableListReq] = useState<CollectionTableListReq>(() => ({
    page: Number(searchParams.get('page')) || 1,
    size: Number(searchParams.get('size')) || 7,
    search: searchParams.get('search') || '',
    type: searchParams.get('type') || '',
    publishStatus: searchParams.get('publishStatus') || '',
    language: searchParams.get('language') as Language || '',
  }));
  const [queryReq, setQueryReq] = useState<CollectionTableListReq>(collectionTableListReq);
  const { episodeListState, loading, refresh: refreshEpisodeList } = useEpisodeState(queryReq);

  const changeSearchParams = useCallback((search: CollectionTableListReq) => {
    setSearchParams({
      page: search.page.toString(),
      size: search.size.toString(),
      search: search.search,
      type: search.type.toString() || '',
      publishStatus: search.publishStatus.toString() || '',
      language: search.language || '',
    });
  }, [setSearchParams]);

  const handleSearch = useCallback((search: CollectionTableListReq) => {
    setCollectionTableListReq(search);
    changeSearchParams(search);
    if (JSON.stringify(search) === JSON.stringify(queryReq)) {
      refreshEpisodeList();
    } else {
      setQueryReq(search);
    }
  }, [changeSearchParams, queryReq, refreshEpisodeList]);

  const handlePublish = useCallback(async (req: CollectionPublishReq) => {
    await fetchEpisodeChangePublish(req);
    await refreshEpisodeList();
  }, [fetchEpisodeChangePublish, refreshEpisodeList]);

  useEnterSearch(useCallback(() => handleSearch({ ...collectionTableListReq, page: 1 }), [collectionTableListReq, handleSearch]));

  const handleSearchInput = useCallback((search: string) => {
    setCollectionTableListReq((prev) => ({ ...prev, search }));
  }, []);

  const handleLanguageChange = useCallback((language: Language | '') => {
    setCollectionTableListReq((prev) => ({ ...prev, language }));
  }, []);

  const handleClearLanguage = useCallback(() => {
    setCollectionTableListReq((prev) => ({ ...prev, language: '' }));
  }, []);

  const handleTypeChange = useCallback((type: CollectionType) => {
    setCollectionTableListReq((prev) => ({ ...prev, type }));
  }, []);

  const handlePublishStatusChange = useCallback((publishStatus: PublishStatus) => {
    setCollectionTableListReq((prev) => ({ ...prev, publishStatus }));
  }, []);

  const handleQuery = useCallback(() => handleSearch({ ...collectionTableListReq, page: 1 }), [collectionTableListReq, handleSearch]);
  const handleRefresh = useCallback(async () => {
    await refreshEpisodeList();
  }, [refreshEpisodeList]);

  const handleDeleteConfirm = useCallback((id: number) => fetchEpisodeDelete(id), [fetchEpisodeDelete]);
  const handlePageChange = useCallback((page: number) => handleSearch({ ...queryReq, page }), [handleSearch, queryReq]);
  const handleSizeChange = useCallback((size: number) => handleSearch({ ...queryReq, size }), [handleSearch, queryReq]);
  const handleView = useCallback((id: number) => navigate(`/episode/video?collectionId=${id}`), [navigate]);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-bold">剧集列表</div>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4" data-enter-search>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <Input
            aria-label="搜索"
            variant="secondary"
            placeholder="搜索ID/编号/剧名/译名"
            className="w-full sm:w-72"
            value={collectionTableListReq.search}
            onChange={(e) => handleSearchInput(e.target.value)}
          />
          <div className="relative">
            <LanguageSelect
              className="w-full sm:w-72"
              language={collectionTableListReq.language as Language}
              onChange={handleLanguageChange}
            />
            {collectionTableListReq.language && (
              <Button
                variant="ghost"
                isIconOnly
                size="sm"
                className="absolute right-7 top-1/2 -translate-y-1/2 min-w-6 h-6"
                onClick={handleClearLanguage}
              >
                <Xmark className="size-3" />
              </Button>
            )}
          </div>
          <CollectionTypeSelect
            className="w-full sm:w-72"
            collectionType={collectionTableListReq.type as CollectionType}
            onChange={handleTypeChange}
          />
          <PublishStatusSelect
            className="w-full sm:w-72"
            publishStatus={collectionTableListReq.publishStatus as PublishStatus}
            onChange={handlePublishStatusChange}
          />
        </div>
        <Button variant="primary" size="sm" onClick={handleQuery}>查询</Button>
        <div className="flex-1"></div>
        <CreateModalButton onSuccess={handleRefresh} />
      </div>
      <div className="relative">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60">
            <Spinner size="lg" />
          </div>
        )}
        <Table>
          <Table.ScrollContainer>
            <Table.Content aria-label="Team members" className="mobile-stack min-w-[600px]">
              <Table.Header>
                <Table.Column>ID</Table.Column>
                <Table.Column isRowHeader>基本信息</Table.Column>
                <Table.Column>总集数</Table.Column>
                <Table.Column>卡点集</Table.Column>
                <Table.Column>语言</Table.Column>
                <Table.Column>类型</Table.Column>
                <Table.Column>上架状态</Table.Column>
                <Table.Column>日期</Table.Column>
                <Table.Column>操作</Table.Column>
              </Table.Header>
              <Table.Body>
                {
                  episodeListState.list?.map(item => (
                    <Table.Row key={item.id}>
                      <Table.Cell>{item.id}</Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center gap-4 p-2 transition-colors">
                          {item.cover ? (
                            <img
                              className="h-24 object-cover rounded-md shadow-sm"
                              src={item.cover}
                            />
                          ) : (
                            <div className="h-24 w-18 border-2 border-dashed border-gray-400 rounded-md flex items-center justify-center shrink-0">
                              <span className="text-gray-400 text-xs">无封面</span>
                            </div>
                          )}
                          <div className="flex flex-col gap-1.5 min-w-0 items-start">
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground font-medium w-10 flex-shrink-0">编号:</span>
                              <span className="text-muted-foreground truncate">{item.bizId}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground font-medium w-10 flex-shrink-0">原名:</span>
                              <span className="text-muted-foreground truncate">{item.sourceName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground font-medium w-10 flex-shrink-0">译名:</span>
                              <span className="text-muted-foreground truncate">{item.name}</span>
                            </div>
                          </div>
                        </div>
                      </Table.Cell>
                      <Table.Cell>{item.episodes}</Table.Cell>
                      <Table.Cell>{item.cutPoint}</Table.Cell>
                      <Table.Cell>
                        <div className="flex flex-col gap-1.5 min-w-0 items-start">
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground font-medium w-10 flex-shrink-0">语言:</span>
                            <span className="text-muted-foreground truncate">{item.language}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground font-medium w-10 flex-shrink-0">来源:</span>
                            <span className="text-muted-foreground truncate">{item.localName}</span>
                          </div>
                        </div>
                      </Table.Cell>
                      <Table.Cell>{item.collectionTypeName}</Table.Cell>
                      <Table.Cell>
                        {item.publishStatus === PublishStatus.Published ? (
                          <span className="inline-flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                            已上架
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                            未上架
                          </span>
                        )}
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center gap-4 p-2 transition-colors">
                          <div className="flex flex-col gap-1.5 min-w-0 items-start">
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground font-medium w-18 flex-shrink-0">创建时间:</span>
                              <span className="text-muted-foreground truncate">{item.createTime}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground font-medium w-18 flex-shrink-0">更新时间:</span>
                              <span className="text-muted-foreground truncate">{item.updateTime}</span>
                            </div>
                          </div>
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <Link className="no-underline hover:underline text-accent mr-2" onClick={() => handleView(item.id)}>
                          查看
                        </Link>
                        <EditModalButton item={item} onSuccess={handleRefresh} />
                        {
                          item.publishStatus === PublishStatus.Published ? (
                            <Link className="no-underline hover:underline text-red-500 mr-2" onClick={() => handlePublish({ id: item.id, publishStatus: PublishStatus.Unpublished })}>
                              下架
                            </Link>
                          ) : (
                            <Link className="no-underline hover:underline text-accent mr-2" onClick={() => handlePublish({ id: item.id, publishStatus: PublishStatus.Published })}>
                              上架
                            </Link>
                          )
                        }
                        <DeleteButton id={item.id} onConfirm={handleDeleteConfirm} onSuccess={handleRefresh} />
                      </Table.Cell>
                    </Table.Row>
                  ))
                }
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </div>
      <TablePagination
        page={queryReq.page || 1}
        size={queryReq.size || 7}
        total={episodeListState.total || 0}
        sizeOptions={[7, 10, 20, 30]}
        onPageChange={handlePageChange}
        onSizeChange={handleSizeChange}
      />
    </div>
  )
}
