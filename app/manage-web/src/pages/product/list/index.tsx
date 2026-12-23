import { Button, Input, Table } from "@heroui/react";
import { useProductTable } from "@app/manage-web/hooks/product";
import { useCallback, useMemo, useState } from "react";
import EditModalButton from "./edit-modal-button";
// import DeleteButton from "@app/manage-web/components/delete-button";
import TablePagination from "@app/manage-web/components/pagination/pagination";
import RegionSelect from "@app/manage-web/components/region-select";
import type { ProductListReq } from "@lib/common/dto/product.schema";
import type { Region } from "@lib/common/consts/region";
import CreateModalButton from "./create-modal-button";
import { useSearchParams } from "react-router";
import { useEnterSearch } from "@app/manage-web/utils/enter-search";

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [productTableReq, setProductTableReq] = useState<ProductListReq>(() => ({
    page: Number(searchParams.get('page')) || 1,
    size: Number(searchParams.get('size')) || 20,
    search: searchParams.get('search') || '',
    region: (searchParams.get('region') || '') as Region | '',
  }));
  const [queryReq, setQueryReq] = useState<ProductListReq>(productTableReq);
  const { productTableState, refresh } = useProductTable(queryReq);

  const changeSearchParams = useCallback((req: ProductListReq) => {
    setSearchParams({
      page: req.page.toString(),
      size: req.size.toString(),
      search: req.search,
      region: req.region,
    });
  }, [setSearchParams]);

  const handleSearch = useCallback((req: ProductListReq) => {
    setProductTableReq(req);
    changeSearchParams(req);
    if (JSON.stringify(req) === JSON.stringify(queryReq)) {
      refresh();
    } else {
      setQueryReq(req);
    }
  }, [changeSearchParams, queryReq, refresh]);

  useEnterSearch(useCallback(() => handleSearch(productTableReq), [handleSearch, productTableReq]));

  const handleSearchInput = useCallback((search: string) => {
    setProductTableReq((prev) => ({ ...prev, search }));
  }, []);
  const handleRegionChange = useCallback((region: Region | '') => {
    setProductTableReq((prev) => ({ ...prev, region }));
  }, []);
  const handleSuccess = useCallback(() => handleSearch(productTableReq), [handleSearch, productTableReq]);
  const handlePageChange = useCallback((page: number) => handleSearch({ ...queryReq, page }), [handleSearch, queryReq]);
  const handleSizeChange = useCallback((size: number) => handleSearch({ ...queryReq, size }), [handleSearch, queryReq]);

  const rows = useMemo(() => productTableState.list ?? [], [productTableState.list]);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-semibold text-gray-700">产品管理</div>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4" data-enter-search>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <Input
            aria-label="搜索"
            variant="secondary"
            placeholder="搜索ID/域名"
            className="w-full sm:w-72"
            value={productTableReq.search}
            onChange={(e) => handleSearchInput(e.target.value)}
          />
          <RegionSelect
            className="w-full sm:w-72"
            value={productTableReq.region}
            onChange={handleRegionChange}
          />
        </div>
        <Button variant="primary" size="sm" onClick={() => handleSearch(productTableReq)}>查询</Button>
        <div className="flex-1"></div>
        <CreateModalButton onSuccess={handleSuccess} />
      </div>
      <div>
        <Table>
          <Table.ScrollContainer>
            <Table.Content aria-label="Team members" className="mobile-stack w-max min-w-full">
              <Table.Header>
                <Table.Column className="whitespace-nowrap">ID</Table.Column>
                <Table.Column className="whitespace-nowrap" isRowHeader>域名</Table.Column>
                <Table.Column className="whitespace-nowrap">地区</Table.Column>
                <Table.Column className="whitespace-nowrap">语言</Table.Column>
                <Table.Column className="whitespace-nowrap">开启金币</Table.Column>
                <Table.Column className="whitespace-nowrap">备注</Table.Column>
                <Table.Column className="whitespace-nowrap">创建时间</Table.Column>
                <Table.Column className="whitespace-nowrap">更新时间</Table.Column>
                <Table.Column>操作</Table.Column>
              </Table.Header>
              <Table.Body>
                {rows.map((item) => (
                  <Table.Row key={item.id}>
                    <Table.Cell className="whitespace-nowrap">{item.id}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.host}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.regionName}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.languageName}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.coinUnlock === 1 ? "是" : "否"}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.desc}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.createTime} </Table.Cell>
                    <Table.Cell className="whitespace-nowrap">{item.updateTime}</Table.Cell>
                    <Table.Cell>
                      <EditModalButton product={item} onSuccess={handleSuccess} />
                      {/* <DeleteButton id={item.id} onConfirm={(id) => console.log(id)} onSuccess={() => handleSearch(productTableReq)} /> */}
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
        total={productTableState.total || 0}
        sizeOptions={[20, 50, 100]}
        onPageChange={handlePageChange}
        onSizeChange={handleSizeChange}
      />
    </div>
  )
}
