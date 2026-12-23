import { Button, Spinner, Table, Tabs } from "@heroui/react";
import { useCallback, useState } from "react";
import { useAdReportDailyGroupState } from "@app/manage-web/hooks/report/use-ad-report-daily-group-state";
import TablePagination from "@app/manage-web/components/pagination/pagination";
import type { AdReportDailyGroupReq } from "@lib/common/dto/ad-report-daily.schema";
import DateRange, { type DateRangeValue } from "@app/manage-web/components/date-range";
import RegionSelect from "@app/manage-web/components/region-select";
import { Region, RegionName } from "@lib/common/consts/region";
import { PixelPlatform } from "@lib/common/consts/pixel";
import { useEnterSearch } from "@app/manage-web/utils/enter-search";

function formatDateFromTimestamp(ts: number): string {
  const d = new Date(ts * 1000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function DailyGroupPanel({ platform }: { platform: number }) {
  const [req, setReq] = useState<AdReportDailyGroupReq>({ start: '', end: '', country: '', platform, page: 1, size: 20 });
  const [queryReq, setQueryReq] = useState<AdReportDailyGroupReq>(req);
  const { adReportDailyGroupState, loading, refresh } = useAdReportDailyGroupState(queryReq);
  const [dateRange, setDateRange] = useState<DateRangeValue | null>(null);

  const handleSearch = useCallback((params: AdReportDailyGroupReq) => {
    if (JSON.stringify(params) === JSON.stringify(queryReq)) {
      refresh();
    } else {
      setQueryReq(params);
    }
  }, [queryReq, refresh]);

  useEnterSearch(useCallback(() => handleSearch(req), [handleSearch, req]));

  const handleDateRangeChange = useCallback((range: DateRangeValue | null) => {
    setDateRange(range);
    setReq((prev) => ({
      ...prev,
      start: range ? formatDateFromTimestamp(range.start) : '',
      end: range ? formatDateFromTimestamp(range.end) : '',
    }));
  }, []);

  const handleCountryChange = useCallback((country: string) => {
    setReq((prev) => ({ ...prev, country }));
  }, []);

  const handlePageChange = useCallback((page: number) => handleSearch({ ...req, page }), [handleSearch, req]);
  const handleSizeChange = useCallback((size: number) => handleSearch({ ...req, size }), [handleSearch, req]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4" data-enter-search>
        <DateRange
          className="w-full sm:w-72"
          defaultValue={dateRange}
          onChange={handleDateRangeChange}
        />
        <RegionSelect
          className="w-full sm:w-72"
          value={req.country as Region | ''}
          onChange={handleCountryChange}
        />
        <Button variant="primary" size="sm" onClick={() => handleSearch(req)}>查询</Button>
      </div>
      <div className="relative">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60">
            <Spinner size="lg" />
          </div>
        )}
        <Table>
          <Table.ScrollContainer>
            <Table.Content aria-label="日报分组数据" className="w-max min-w-full">
              <Table.Header>
                <Table.Column className="whitespace-nowrap" isRowHeader>日期</Table.Column>
                <Table.Column className="whitespace-nowrap">地区</Table.Column>
                <Table.Column className="whitespace-nowrap">花费</Table.Column>
                <Table.Column className="whitespace-nowrap">购物次数</Table.Column>
                <Table.Column className="whitespace-nowrap">单次购物费用</Table.Column>
                <Table.Column className="whitespace-nowrap">购物转化价值</Table.Column>
                <Table.Column className="whitespace-nowrap">ROAS</Table.Column>
                <Table.Column className="whitespace-nowrap">展示次数</Table.Column>
                <Table.Column className="whitespace-nowrap">CPM</Table.Column>
                <Table.Column className="whitespace-nowrap">点击量</Table.Column>
                <Table.Column className="whitespace-nowrap">单次点击费用</Table.Column>
                <Table.Column className="whitespace-nowrap">链接点击率</Table.Column>
              </Table.Header>
              <Table.Body>
                {(adReportDailyGroupState.list ?? []).map((item, index) => (
                  <Table.Row key={`${item.date}-${item.region}-${index}`}>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">{item.date}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">{RegionName[item.region as Region] || item.region}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">${item.spendSum.toFixed(2)}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">{item.purchaseConversionCountSum}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">${(item.spendSum / item.purchaseConversionCountSum).toFixed(2)}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">${item.purchasesConversionValueSum.toFixed(2)}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">${(item.purchasesConversionValueSum / item.spendSum * 100).toFixed(2)}%</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">{item.impressionsSum}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">${(item.spendSum / item.impressionsSum * 1000).toFixed(2)}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">{item.clicksNumSum}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">${(item.spendSum / item.clicksNumSum).toFixed(2)}</Table.Cell>
                    <Table.Cell className="whitespace-nowrap border-x border-gray-100">{(item.clicksNumSum / item.impressionsSum * 100).toFixed(2)}%</Table.Cell>
                  </Table.Row>
                ))}
                {adReportDailyGroupState.summary && (() => {
                  const s = adReportDailyGroupState.summary;
                  return (
                    <Table.Row key="total" className="font-semibold bg-gray-50">
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">总计</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">--</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">${s.spendSum.toFixed(2)}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">{s.purchaseConversionCountSum}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">${s.purchaseConversionCountSum ? (s.spendSum / s.purchaseConversionCountSum).toFixed(2) : '0.00'}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">${s.purchasesConversionValueSum.toFixed(2)}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">${s.spendSum ? (s.purchasesConversionValueSum / s.spendSum * 100).toFixed(2) : '0.00'}%</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">{s.impressionsSum}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">${s.impressionsSum ? (s.spendSum / s.impressionsSum * 1000).toFixed(2) : '0.00'}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">{s.clicksNumSum}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">${s.clicksNumSum ? (s.spendSum / s.clicksNumSum).toFixed(2) : '0.00'}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap border-x border-gray-100">{s.impressionsSum ? (s.clicksNumSum / s.impressionsSum * 100).toFixed(2) : '0.00'}%</Table.Cell>
                    </Table.Row>
                  );
                })()}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </div>
      <TablePagination
        page={adReportDailyGroupState.page || 1}
        size={adReportDailyGroupState.size || 20}
        total={adReportDailyGroupState.total || 0}
        sizeOptions={[20, 30, 50, 100]}
        onPageChange={handlePageChange}
        onSizeChange={handleSizeChange}
      />
    </div>
  );
}

export default function DailyGroup() {
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-semibold text-gray-700">日报分组</div>
      </div>
      <Tabs defaultSelectedKey="tiktok">
        <Tabs.ListContainer>
          <Tabs.List aria-label="平台">
            <Tabs.Tab id="tiktok">TikTok<Tabs.Indicator /></Tabs.Tab>
            <Tabs.Tab id="facebook">Facebook<Tabs.Indicator /></Tabs.Tab>
          </Tabs.List>
        </Tabs.ListContainer>
        <Tabs.Panel id="tiktok">
          <DailyGroupPanel platform={PixelPlatform.TikTok} />
        </Tabs.Panel>
        <Tabs.Panel id="facebook">
          <DailyGroupPanel platform={PixelPlatform.Facebook} />
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
