import { useDeleteSku, useSkuList } from "@app/manage-web/hooks/sku";
import { Button, Input, Link, Spinner, Table, Tooltip } from "@heroui/react";
import { SkuImportant, SkuType } from "@lib/common/consts/sku";
import { useCallback, useState } from "react";
import { useSearchParams } from "react-router";
import CreateModalButton from "./create-modal-button";
import DeleteButton from "@app/manage-web/components/delete-button";
import type { SkuManageListReq } from "@lib/common/dto/sku.schema";
import ProductSelect from "@app/manage-web/components/product-select";
import RegionSelect from "@app/manage-web/components/region-select";
import EditModalButton from "./edit-modal-button";
import TablePagination from "@app/manage-web/components/pagination/pagination";
import { Region, RegionName } from "@lib/common/consts/region";
import { useEnterSearch } from "@app/manage-web/utils/enter-search";

export default function SkuList() {
  const { fetchDeleteSku } = useDeleteSku();
  const [searchParams, setSearchParams] = useSearchParams();

  const [skuManageListReq, setSkuManageListReq] = useState<SkuManageListReq>(() => ({
    page: Number(searchParams.get('page')) || 1,
    size: Number(searchParams.get('size')) || 20,
    search: searchParams.get('search') || '',
    productId: Number(searchParams.get('productId')) || 0,
    region: searchParams.get('region') || '',
  }));
  const [queryReq, setQueryReq] = useState<SkuManageListReq>(skuManageListReq);
  const { skuManageListResp, loading, refresh } = useSkuList(queryReq);

  const changeSearchParams = useCallback((req: SkuManageListReq) => {
    setSearchParams({
      page: req.page.toString(),
      size: req.size.toString(),
      search: req.search,
      productId: req.productId.toString(),
      region: req.region,
    });
  }, [setSearchParams]);

  const handleSearch = useCallback((req: SkuManageListReq) => {
    setSkuManageListReq(req);
    changeSearchParams(req);
    if (JSON.stringify(req) === JSON.stringify(queryReq)) {
      refresh();
    } else {
      setQueryReq(req);
    }
  }, [changeSearchParams, queryReq, refresh]);

  useEnterSearch(useCallback(() => handleSearch(skuManageListReq), [handleSearch, skuManageListReq]));

  const handleSearchInput = useCallback((search: string) => {
    setSkuManageListReq((prev) => ({ ...prev, search }));
  }, []);
  const handleProductChange = useCallback((productId: number) => {
    setSkuManageListReq((prev) => ({ ...prev, productId }));
  }, []);
  const handleRegionChange = useCallback((region: string) => {
    setSkuManageListReq((prev) => ({ ...prev, region }));
  }, []);
  const handleSuccess = useCallback(async () => {
    handleSearch(skuManageListReq);
  }, [handleSearch, skuManageListReq]);
  const handleDeleteConfirm = useCallback((id: number) => fetchDeleteSku({ id }), [fetchDeleteSku]);
  const handlePageChange = useCallback((page: number) => handleSearch({ ...queryReq, page }), [handleSearch, queryReq]);
  const handleSizeChange = useCallback((size: number) => handleSearch({ ...queryReq, size }), [handleSearch, queryReq]);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-semibold text-gray-700">商品管理</div>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4" data-enter-search>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <Input
            aria-label="搜索"
            variant="secondary"
            placeholder="搜索ID/编号"
            className="w-full sm:w-72"
            value={skuManageListReq.search}
            onChange={(e) => handleSearchInput(e.target.value)}
          />
          <ProductSelect className="w-full sm:w-72" value={skuManageListReq.productId} onChange={handleProductChange} />
          <RegionSelect className="w-full sm:w-72" value={skuManageListReq.region as Region | ""} onChange={handleRegionChange} />
        </div>
        <Button variant="primary" size="sm" onClick={handleSuccess}>查询</Button>
        <div className="flex-1"></div>
        <CreateModalButton onSuccess={handleSuccess} />
      </div>
      <div className="relative">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60">
            <Spinner size="lg" />
          </div>
        )}
        <Table>
          <Table.ScrollContainer>
            <Table.Content aria-label="Team members" className="mobile-stack w-max min-w-full">
              <Table.Header>
                <Table.Column className="whitespace-nowrap" isRowHeader>ID</Table.Column>
                <Table.Column className="whitespace-nowrap">产品域名</Table.Column>
                <Table.Column className="whitespace-nowrap">展示区域</Table.Column>
                <Table.Column className="whitespace-nowrap">价格</Table.Column>
                <Table.Column className="whitespace-nowrap">首订价格</Table.Column>
                <Table.Column className="whitespace-nowrap">类型</Table.Column>
                <Table.Column className="whitespace-nowrap">权重</Table.Column>
                <Table.Column className="whitespace-nowrap">周期/金币</Table.Column>
                <Table.Column className="whitespace-nowrap">周总数/金币赠送</Table.Column>
                <Table.Column className="whitespace-nowrap">横幅描述</Table.Column>
                <Table.Column className="whitespace-nowrap">重点展示</Table.Column>
                <Table.Column className="whitespace-nowrap">支付选项</Table.Column>
                <Table.Column className="whitespace-nowrap">PayPal计划ID</Table.Column>
                <Table.Column className="whitespace-nowrap">挽留套餐</Table.Column>
                <Table.Column className="whitespace-nowrap">创建时间</Table.Column>
                <Table.Column className="whitespace-nowrap">更新时间</Table.Column>
                <Table.Column>操作</Table.Column>
              </Table.Header>
              <Table.Body>
                {skuManageListResp.list?.map((item) => (
                  <Table.Row key={item.id}>
                    <Table.Cell className="whitespace-nowrap">
                      <Tooltip delay={0} >
                        <Link>{item.id}</Link>
                        <Tooltip.Content placement="right">
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground truncate">{item.bizId}</span>
                          </div>
                        </Tooltip.Content>
                      </Tooltip>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.productHost}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.region ? RegionName[item.region as Region] : '产品范围全部'}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      <Tooltip delay={0} >
                        <Link>{item.currency} {item.price}</Link>
                        <Tooltip.Content placement="right">
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground truncate">{item.currencySign} {item.price}</span>
                          </div>
                        </Tooltip.Content>
                      </Tooltip>
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">
                      {item.firstPeriodPrice === '0.00' ? '--' : (
                        <Tooltip delay={0} >
                          <Link>{item.currency} {item.firstPeriodPrice}</Link>
                          <Tooltip.Content placement="right">
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground truncate">{item.currency} {item.firstPeriodPrice}</span>
                            </div>
                          </Tooltip.Content>
                        </Tooltip>
                      )}
                    </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.skuTypeName}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.weight}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.skuType === SkuType.Subscription ? item.periodTypeName : item.coinNum}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.skuType === SkuType.Subscription ? item.periodTotal : item.coinBonus}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.desc}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.important === SkuImportant.Yes ? "是" : "否"}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.paymentOptionId === 0 ? '' : `[${item.paymentOptionId}] ${item.paymentOptionName}`}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.paypalPlanId}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.isRetrieve === 1 ? "是" : "否"}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.createTime} </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.updateTime}</Table.Cell>
                    <Table.Cell>
                      <EditModalButton sku={item} onSuccess={handleSuccess} />
                      <DeleteButton id={item.id} onConfirm={handleDeleteConfirm} onSuccess={handleSuccess} />
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </div>
      <TablePagination
        page={queryReq.page || 1}
        size={queryReq.size || 20}
        total={skuManageListResp.total || 0}
        sizeOptions={[20, 50, 100]}
        onPageChange={handlePageChange}
        onSizeChange={handleSizeChange}
      />
    </div>
  )
}
