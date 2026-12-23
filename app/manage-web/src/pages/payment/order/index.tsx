import { Button, Input, Spinner } from "@heroui/react";
import { useCallback, useMemo, useState } from "react";
import { useOrderListState } from "@app/manage-web/hooks/payment/use-order-list-state";
import TablePagination from "@app/manage-web/components/pagination/pagination";
import type { OrderListReq } from "@lib/common/dto/order.schema";
import OrderStatusSelect from "@app/manage-web/components/order-select";
import type { OrderStatus } from "@lib/common/consts/order";
import { useSearchParams } from "react-router";
import DateRange, { type DateRangeValue } from "@app/manage-web/components/date-range";
import { SkuType } from "@lib/common/consts/sku";
import OrderTable from "./order-table";
import { PaymentChannel } from "@lib/common/consts/payment";
import ProductMultipleSelect from "@app/manage-web/components/product-select/product-multiple-select";
import OrderTypeSelect from "@app/manage-web/components/order-type-select";
import ColumnSettingsButton from "./column-settings-button";
import SubscriptionChannelSelect from "@app/manage-web/components/subscription-select/subscription-channel-select";
import SubscriptionPeriodSelect from "@app/manage-web/components/subscription-period-select";
import { SkuPeriodType } from "@lib/common/consts/sku";
import { useEnterSearch } from "@app/manage-web/utils/enter-search";

const ALL_COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'bizId', label: '编号' },
  { key: 'host', label: '来源' },
  { key: 'platfrom', label: '平台' },
  { key: 'userId', label: '用户ID' },
  { key: 'email', label: '邮箱' },
  { key: 'amount', label: '支付金额' },
  { key: 'dollar', label: '美元金额' },
  { key: 'orderType', label: '订阅' },
  { key: 'subscriptionPeriod', label: '订阅周期' },
  { key: 'subscriptionCount', label: '订阅期数' },
  { key: 'paymentChennel', label: '支付渠道' },
  { key: 'paymentTypeName', label: '支付方式' },
  { key: 'orderStatus', label: '订单状态' },
  { key: 'collectionBizId', label: '剧集编号' },
  { key: 'collectionSourceName', label: '剧集原名' },
  { key: 'collectionName', label: '剧集译名' },
  { key: 'createTime', label: '创建时间' },
  { key: 'updateTime', label: '更新时间' },
];

const STORAGE_KEY = 'order-list-visible-columns';

export default function OrderList() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialParams = useMemo<OrderListReq>(() => ({
    page: Number(searchParams.get('page')) || 1,
    size: Number(searchParams.get('size')) || 20,
    search: searchParams.get('search') || '',
    userId: searchParams.get('userId') || '',
    status: searchParams.get('status') || '',
    productId: searchParams.get('productId') || '',
    startDate: searchParams.get('startDate') || '',
    endDate: searchParams.get('endDate') || '',
    orderType: searchParams.get('orderType') || '',
    subscriptionCount: searchParams.get('subscriptionCount') || '',
    collectionBizId: searchParams.get('collectionBizId') || '',
    channel: searchParams.get('channel') || '',
    subscriptionPeriod: searchParams.get('subscriptionPeriod') || '',
  }), []);

  const initDateRange: DateRangeValue | null = useMemo(() =>
    initialParams.startDate && initialParams.endDate
      ? { start: Number(initialParams.startDate), end: Number(initialParams.endDate) }
      : null,
    []);

  const initProductIds: number[] = initialParams.productId
    ? initialParams.productId.split(',').map(Number).filter((id) => !isNaN(id) && id !== 0)
    : [];

  const [orderListReq, setOrderListReq] = useState<OrderListReq>(initialParams);
  const [queryReq, setQueryReq] = useState<OrderListReq>(initialParams);
  // 查询条件变化时由 SWR 自动请求，初始参数即缓存的 key
  const { orderListState, loading, refresh: refreshOrderList } = useOrderListState(queryReq);
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>(initProductIds);
  const [dateRange, setDateRange] = useState<DateRangeValue | null>(initDateRange);
  const [showAdvanced, setShowAdvanced] = useState(searchParams.get('advanced') === 'true');
  const [visibleColumns, setVisibleColumns] = useState<Set<string>>(new Set(ALL_COLUMNS.map((c) => c.key)));

  const changeSearchParams = useCallback((req: OrderListReq, advanced?: boolean) => {
    setSearchParams({
      page: req.page.toString(),
      size: req.size.toString(),
      search: req.search.toString(),
      userId: req.userId.toString(),
      status: req.status.toString(),
      productId: req.productId.toString(),
      orderType: req.orderType.toString(),
      subscriptionCount: req.subscriptionCount.toString(),
      collectionBizId: req.collectionBizId.toString(),
      channel: req.channel.toString(),
      subscriptionPeriod: req.subscriptionPeriod.toString(),
      advanced: (advanced ?? showAdvanced).toString(),
      ...(req.startDate ? { startDate: req.startDate, endDate: req.endDate } : { startDate: "", endDate: "" }),
    });
  }, [setSearchParams, showAdvanced]);

  const handleSearch = useCallback((req: OrderListReq) => {
    const finalReq = {
      ...req,
      ...(dateRange
        ? { startDate: dateRange.start.toString(), endDate: dateRange.end.toString() }
        : { startDate: "", endDate: "" }),
    };
    changeSearchParams(finalReq);
    if (JSON.stringify(finalReq) === JSON.stringify(queryReq)) {
      refreshOrderList();
    } else {
      setQueryReq(finalReq);
    }
  }, [changeSearchParams, dateRange, queryReq, refreshOrderList]);

  useEnterSearch(useCallback(() => handleSearch(orderListReq), [handleSearch, orderListReq]));

  const handlePageChange = useCallback((page: number) => handleSearch({ ...orderListReq, page }), [handleSearch, orderListReq]);
  const handleSizeChange = useCallback((size: number) => handleSearch({ ...orderListReq, size }), [handleSearch, orderListReq]);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-semibold text-gray-700">订单管理</div>
      </div>
      <div className="mb-4 space-y-3" data-enter-search>
        <div className="flex items-center gap-2 flex-wrap">
          <Input aria-label="搜索" variant="secondary" placeholder="搜索订单ID/编号" className="w-full sm:w-72" value={orderListReq.search} onChange={(e) => setOrderListReq({ ...orderListReq, search: e.target.value })} />
          <OrderTypeSelect className="w-full sm:w-72" value={orderListReq.orderType as SkuType | ''} onChange={(val) => setOrderListReq({ ...orderListReq, orderType: val })} />
          <OrderStatusSelect className="w-full sm:w-72" value={orderListReq.status ? Number(orderListReq.status) as OrderStatus : ''} onChange={(status) => setOrderListReq({ ...orderListReq, status: status as string })} />
          <DateRange className="w-full sm:w-72" defaultValue={initDateRange} onChange={setDateRange} />
          <Button variant="primary" size="sm" onClick={() => handleSearch(orderListReq)}>查询</Button>
          <Button variant={showAdvanced ? "primary" : "secondary"} size="sm" onClick={() => { const next = !showAdvanced; setShowAdvanced(next); changeSearchParams(orderListReq, next); }}>高级筛选</Button>
          <ColumnSettingsButton columns={ALL_COLUMNS} storageKey={STORAGE_KEY} onChange={setVisibleColumns} />
        </div>
        {showAdvanced && (
          <div className="flex items-center gap-2 flex-wrap">
            <Input aria-label="搜索用户" variant="secondary" placeholder="搜索用户ID" className="w-full sm:w-72" value={orderListReq.userId} onChange={(e) => setOrderListReq({ ...orderListReq, userId: e.target.value })} />
            <Input aria-label="剧集编号" variant="secondary" placeholder="剧集编号" className="w-full sm:w-72" value={orderListReq.collectionBizId} onChange={(e) => setOrderListReq({ ...orderListReq, collectionBizId: e.target.value })} />
            <Input aria-label="订阅期数" variant="secondary" placeholder="订阅期数" className="w-full sm:w-72" value={orderListReq.subscriptionCount} onChange={(e) => setOrderListReq({ ...orderListReq, subscriptionCount: e.target.value })} />
            <ProductMultipleSelect className="w-full sm:w-72" value={selectedProductIds} onChange={(productIds) => { setSelectedProductIds(productIds); setOrderListReq({ ...orderListReq, productId: productIds.join(',') }) }} />
            <SubscriptionChannelSelect className="w-full sm:w-72" value={orderListReq.channel as PaymentChannel | ''} onChange={(channel) => setOrderListReq({ ...orderListReq, channel })} />
            <SubscriptionPeriodSelect className="w-full sm:w-72" value={orderListReq.subscriptionPeriod as SkuPeriodType | ''} onChange={(period) => setOrderListReq({ ...orderListReq, subscriptionPeriod: period })} />
            <div className="flex-1"></div>
          </div>
        )}
      </div>
      <div className="relative">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60">
            <Spinner size="lg" />
          </div>
        )}
        <OrderTable list={orderListState.list} visibleColumns={visibleColumns} />
      </div>
      <TablePagination
        page={orderListState.page || 1}
        size={orderListState.size || 10}
        total={orderListState.total || 0}
        sizeOptions={[20, 30, 50, 100]}
        onPageChange={handlePageChange}
        onSizeChange={handleSizeChange}
      />
    </div>
  )
};
