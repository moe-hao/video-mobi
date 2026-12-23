import { Button, Input, Spinner, Table } from "@heroui/react";
import { useCallback, useMemo, useState } from "react";
import SubscriptionStatusPoint from "./subscription-status";
import UnsubscribeButton from "./unsubscribe-button";
import { useSubscriptionCancel, useSubscriptionListState } from "@app/manage-web/hooks/payment";
import TablePagination from "@app/manage-web/components/pagination/pagination";
import type { SubscriptionListReq } from "@lib/common/dto/subscription.schema";
import { useSearchParams } from "react-router";
import SubscriptionStatusSelect from "@app/manage-web/components/subscription-select/subscription-status-select";
import SubscriptionChannelSelect from "@app/manage-web/components/subscription-select/subscription-channel-select";
import { SubscriptionStatus } from "@lib/common/consts/subscription";
import { PaymentChannel } from "@lib/common/consts/payment";
import DateRange, { type DateRangeValue } from "@app/manage-web/components/date-range";
import { useEnterSearch } from "@app/manage-web/utils/enter-search";
import { useToast } from "@app/manage-web/contexts/toast-context";

export default function SubscriptionList() {
  const { cancelSubscription } = useSubscriptionCancel();
  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialParams = useMemo<SubscriptionListReq>(() => ({
    page: Number(searchParams.get('page')) || 1,
    size: Number(searchParams.get('size')) || 20,
    status: searchParams.get('status') || '',
    subscriptionNo: searchParams.get('subscriptionNo') || '',
    userId: searchParams.get('userId') || '',
    channel: searchParams.get('channel') || '',
    startDate: searchParams.get('startDate') || '',
    endDate: searchParams.get('endDate') || '',
  }), []);

  const initDateRange: DateRangeValue | null =
    initialParams.startDate && initialParams.endDate
      ? { start: Number(initialParams.startDate), end: Number(initialParams.endDate) }
      : null;

  const [subscriptionListReq, setSubscriptionListReq] = useState<SubscriptionListReq>(initialParams);
  const [queryReq, setQueryReq] = useState<SubscriptionListReq>(initialParams);
  const [dateRange, setDateRange] = useState<DateRangeValue | null>(initDateRange);
  const { subscriptionListState, loading, refresh: refreshSubscriptionList } = useSubscriptionListState(queryReq);

  const changeSearchParams = useCallback((req: SubscriptionListReq) => {
    setSearchParams({
      page: req.page.toString(),
      size: req.size.toString(),
      status: req.status.toString(),
      subscriptionNo: req.subscriptionNo.toString(),
      userId: req.userId.toString(),
      channel: req.channel.toString(),
      ...(req.startDate ? { startDate: req.startDate, endDate: req.endDate } : { startDate: "", endDate: "" }),
    });
  }, [setSearchParams]);

  const handleSearchSubscription = useCallback((req: SubscriptionListReq) => {
    const finalReq = {
      ...req,
      ...(dateRange
        ? { startDate: dateRange.start.toString(), endDate: dateRange.end.toString() }
        : { startDate: "", endDate: "" }),
    };
    changeSearchParams(finalReq);
    if (JSON.stringify(finalReq) === JSON.stringify(queryReq)) {
      refreshSubscriptionList();
    } else {
      setQueryReq(finalReq);
    }
  }, [changeSearchParams, dateRange, queryReq, refreshSubscriptionList]);

  useEnterSearch(useCallback(() => handleSearchSubscription(subscriptionListReq), [handleSearchSubscription, subscriptionListReq]));

  const handleCancelSubscription = useCallback(async (id: number) => {
    try {
      await cancelSubscription(id);
      toast.add({ title: "退订成功", variant: "success" });
    } catch (e) {
      toast.add({ title: "退订失败", description: e instanceof Error ? e.message : "未知错误", variant: "danger" });
      throw e;
    }
  }, [cancelSubscription, toast]);

  const handlePageChange = useCallback((page: number) => handleSearchSubscription({ ...queryReq, page }), [handleSearchSubscription, queryReq]);
  const handleSizeChange = useCallback((size: number) => handleSearchSubscription({ ...queryReq, size }), [handleSearchSubscription, queryReq]);
  const handleDateRangeChange = useCallback((range: DateRangeValue | null) => setDateRange(range), []);
  const handleUnsubscribeSuccess = useCallback(async () => {
    handleSearchSubscription(subscriptionListReq);
  }, [handleSearchSubscription, subscriptionListReq]);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-semibold text-gray-700">订阅管理</div>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4" data-enter-search>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <Input
            aria-label="搜索"
            variant="secondary"
            placeholder="搜索订阅ID/编号"
            className="w-full sm:w-72"
            value={subscriptionListReq.subscriptionNo}
            onChange={(e) => setSubscriptionListReq({ ...subscriptionListReq, subscriptionNo: e.target.value })}
          />
          <Input
            aria-label="用户ID"
            variant="secondary"
            placeholder="搜索用户ID"
            className="w-full sm:w-72"
            value={subscriptionListReq.userId}
            onChange={(e) => setSubscriptionListReq({ ...subscriptionListReq, userId: e.target.value })}
          />
          <SubscriptionStatusSelect className="w-full sm:w-72" value={subscriptionListReq.status as SubscriptionStatus} onChange={(status) => setSubscriptionListReq({ ...subscriptionListReq, status })} />
          <SubscriptionChannelSelect className="w-full sm:w-72" value={subscriptionListReq.channel as PaymentChannel} onChange={(channel) => setSubscriptionListReq({ ...subscriptionListReq, channel })} />
          <DateRange className="w-full sm:w-72" defaultValue={initDateRange} onChange={handleDateRangeChange} />
        </div>
        <Button variant="primary" size="sm" onClick={() => handleSearchSubscription(subscriptionListReq)}>查询</Button>
        <div className="flex-1"></div>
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
                <Table.Column isRowHeader>订阅编号</Table.Column>
                <Table.Column>用户ID</Table.Column>
                <Table.Column>订阅渠道</Table.Column>
                <Table.Column>订阅状态</Table.Column>
                <Table.Column>创建时间</Table.Column>
                <Table.Column>更新时间</Table.Column>
                <Table.Column>操作</Table.Column>
              </Table.Header>
              <Table.Body>
                {subscriptionListState.list?.map((item) => (
                  <Table.Row key={item.id}>
                    <Table.Cell>{item.id}</Table.Cell>
                    <Table.Cell>{item.subscriptionNo}</Table.Cell>
                    <Table.Cell>{item.userId}</Table.Cell>
                    <Table.Cell>{item.subscriptionChannel}</Table.Cell>
                    <Table.Cell>
                      <SubscriptionStatusPoint status={item.subscriptionStatus} name={item.subscriptionStatusName} />
                    </Table.Cell>
                    <Table.Cell>{item.createTime} </Table.Cell>
                    <Table.Cell>{item.updateTime}</Table.Cell>
                    <Table.Cell>
                      {(item.subscriptionChannel === PaymentChannel.Antom || item.subscriptionChannel === PaymentChannel.UseePay) && item.subscriptionStatus === SubscriptionStatus.Active && (
                        <UnsubscribeButton
                          id={item.id}
                          onConfirm={handleCancelSubscription}
                          onSuccess={handleUnsubscribeSuccess}
                        />
                      )}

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
        total={subscriptionListState.total || 0}
        sizeOptions={[20, 30, 50, 100]}
        onPageChange={handlePageChange}
        onSizeChange={handleSizeChange}
      />
    </div>
  )
}
