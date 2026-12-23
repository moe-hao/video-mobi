import { Button, Input, Spinner } from "@heroui/react";
import { useCallback, useMemo, useState } from "react";
import { useDisputeOrderState } from "@app/manage-web/hooks/payment/use-dispute-order-state";
import type { ManageUserHistoryReq } from "@lib/common/dto/user.schema";
import { SkuType } from "@lib/common/consts/sku";
import { useUserDetail, useUserWatchHistory, useUserCoinHistory } from "@app/manage-web/hooks/user/use-user-detail";
import { SectionTitle, InfoField, TabButton, DataTable } from "./components";
import { COIN_COMM_LABEL, ORDER_STATUS_LABEL, PAYMENT_TYPE_LABEL } from "./constants";

const PAGE_SIZE = 20;

export default function Dispute() {
  const [search, setSearch] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'watch' | 'coin'>('watch');
  const [watchPage, setWatchPage] = useState(1);
  const [coinPage, setCoinPage] = useState(1);

  const { disputeOrderState, loading: disputeLoading, refresh: refreshDispute } = useDisputeOrderState(submittedSearch || null);

  const detailUserId = submittedSearch && disputeOrderState.userId ? disputeOrderState.userId : null;
  const { userDetailState, loading: userDetailLoading, refresh: refreshUserDetail } = useUserDetail(detailUserId);

  const watchHistoryReq = useMemo<ManageUserHistoryReq | null>(
    () => (detailUserId ? { userId: detailUserId, page: watchPage, size: PAGE_SIZE } : null),
    [detailUserId, watchPage],
  );
  const coinHistoryReq = useMemo<ManageUserHistoryReq | null>(
    () => (detailUserId ? { userId: detailUserId, page: coinPage, size: PAGE_SIZE } : null),
    [detailUserId, coinPage],
  );
  const { watchHistoryState } = useUserWatchHistory(watchHistoryReq);
  const { coinHistoryState } = useUserCoinHistory(coinHistoryReq);

  const loading = disputeLoading || (detailUserId !== null && userDetailState.id !== detailUserId);
  const detailLoading = detailUserId !== null && userDetailLoading && userDetailState.id !== detailUserId;

  const handleSearch = useCallback(() => {
    if (!search) return;
    setWatchPage(1);
    setCoinPage(1);
    setActiveTab('watch');
    if (search === submittedSearch) {
      refreshDispute();
      refreshUserDetail();
    } else {
      setSubmittedSearch(search);
    }
  }, [search, submittedSearch, refreshDispute, refreshUserDetail]);

  const handleWatchPageChange = useCallback((page: number) => setWatchPage(page), []);
  const handleCoinPageChange = useCallback((page: number) => setCoinPage(page), []);
  const handleWatchTab = useCallback(() => setActiveTab('watch'), []);
  const handleCoinTab = useCallback(() => setActiveTab('coin'), []);
  const handleSearchInputChange = useCallback((value: string) => setSearch(value), []);

  const watchPagination = useMemo(() => ({
    page: watchHistoryState.page,
    size: watchHistoryState.size,
    total: watchHistoryState.total,
    onPageChange: handleWatchPageChange,
  }), [watchHistoryState.page, watchHistoryState.size, watchHistoryState.total, handleWatchPageChange]);

  const coinPagination = useMemo(() => ({
    page: coinHistoryState.page,
    size: coinHistoryState.size,
    total: coinHistoryState.total,
    onPageChange: handleCoinPageChange,
  }), [coinHistoryState.page, coinHistoryState.size, coinHistoryState.total, handleCoinPageChange]);

  return (
    <div>
      {/* Header + Search */}
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-semibold text-gray-700">Dispute Order</div>
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
        <Input
          aria-label="order"
          variant="secondary"
          placeholder="Order No / Channel No"
          className="w-full sm:w-72"
          value={search}
          onChange={(e) => handleSearchInputChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <Button variant="primary" size="sm" onClick={handleSearch}>Search</Button>
      </div>

      {/* Loading overlay */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <Spinner size="lg" />
        </div>
      )}

      {/* Results */}
      {submittedSearch && !loading && disputeOrderState.id && (
        <div className="space-y-6">
          {/* Order Info */}
          <section>
            <SectionTitle>Order Info</SectionTitle>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <InfoField label="Order No" value={disputeOrderState.bizId} />
                <InfoField label="User ID" value={disputeOrderState.userId} />
                <InfoField label="User No" value={disputeOrderState.userNo} />
                <InfoField label="Amount" value={`${disputeOrderState.currency} ${disputeOrderState.amount}`} />
                <InfoField label="Type" value={disputeOrderState.orderType === SkuType.Subscription ? 'Subscription' : 'Coin'} />
                <InfoField label="Channel" value={disputeOrderState.paymentChennel} />
                <InfoField label="Payment Type" value={PAYMENT_TYPE_LABEL[disputeOrderState.paymentType] || disputeOrderState.paymentTypeName} />
                <InfoField label="Payment ID" value={disputeOrderState.paymentId || '--'} />
                <InfoField label="Status" value={ORDER_STATUS_LABEL[disputeOrderState.orderStatus] || disputeOrderState.orderStatus} />
                <InfoField label="Create Time" value={disputeOrderState.createTime} />
                <InfoField label="Update Time" value={disputeOrderState.updateTime} />
              </div>
            </div>
          </section>

          {/* Member Info */}
          <section>
            <SectionTitle>Member Info</SectionTitle>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <InfoField label="Status" value={userDetailState.memberStatus} highlight={userDetailState.memberStatus === 'Active' ? 'green' : 'red'} />
                <InfoField label="Expire Time" value={detailLoading ? '--' : userDetailState.expireTime} />
                <InfoField label="Coin Balance" value={detailLoading ? '--' : userDetailState.coinNum} />
              </div>
            </div>
          </section>

          {/* Tabs + History */}
          <section>
            <div className="flex gap-1 border-b border-gray-200 mb-4 overflow-x-auto">
              <TabButton label="Watch History" active={activeTab === 'watch'} onClick={handleWatchTab} />
              <TabButton label="Coin History" active={activeTab === 'coin'} onClick={handleCoinTab} />
            </div>

            {activeTab === 'watch' && (
              <DataTable
                emptyText="No watch history"
                columns={['Collection', 'Episode', 'Total Episodes', 'Cut Point', 'Status', 'Update Time']}
                rows={watchHistoryState.list?.map((item) => [
                  item.collectionName,
                  `Ep ${item.epNum}`,
                  `${item.collectionEpisodes} eps`,
                  `${item.cutPoint} eps`,
                  item.isDeleted ? <span key="del" className="text-red-500">Deleted</span> : <span key="ok" className="text-green-600">Normal</span>,
                  item.updateTime,
                ])}
                pagination={watchPagination}
              />
            )}

            {activeTab === 'coin' && (
              <DataTable
                emptyText="No coin history"
                columns={['Coins', 'Type', 'Collection', 'Episode', 'Time']}
                rows={coinHistoryState.list?.map((item) => [
                  <span key="coin" className={item.commType === 'charge' ? 'text-green-600' : 'text-red-500'}>
                    {item.commType === 'charge' ? '+' : '-'}{item.coinNum}
                  </span>,
                  COIN_COMM_LABEL[item.commType] || item.commType,
                  item.collectionName,
                  item.epNum > 0 ? `Ep ${item.epNum}` : '--',
                  item.createTime,
                ])}
                pagination={coinPagination}
              />
            )}
          </section>
        </div>
      )}
    </div>
  );
}
