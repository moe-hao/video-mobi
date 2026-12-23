import { useCallback, useMemo, useState } from "react";
import { Spinner } from "@heroui/react";
import { type DateValue, today } from "@internationalized/date";
import { useAdReportDailySummaryState } from "@app/manage-web/hooks/report/use-ad-report-daily-summary-state";
import SingleDatePicker from "@app/manage-web/components/date-picker";
import SummaryCard from "./summary-card";
import type { AdReportDailySummaryResp } from "@lib/common/dto/ad-report-daily.schema";

const formatDate = (date: DateValue) =>
  `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`;

const hasData = (summary: AdReportDailySummaryResp): boolean => !!summary.spend && Number(summary.spend) > 0;

const SummarySection = ({ title, summary }: { title: string; summary: AdReportDailySummaryResp }) => {
  const hasVisibleData = hasData(summary);
  const cards = useMemo(() => {
    if (!hasVisibleData) {
      return [];
    }
    return [
      { label: "总花费", value: `$${Number(summary.spend).toLocaleString()}` },
      { label: "总购物转化价值", value: `$${Number(summary.purchasesConversionValue).toLocaleString()}` },
      { label: "ROAS", value: summary.purchaseRoas },
      { label: "平均购物转化成本", value: `$${summary.purchaseConversionCount ? (Number(summary.spend) / summary.purchaseConversionCount).toFixed(2) : '0.00'}` },
    ];
  }, [hasVisibleData, summary]);

  return (
    <div>
      <div className="text-sm font-medium text-gray-600 mb-2">{title}</div>
      {hasVisibleData ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {cards.map((card) => (
            <SummaryCard key={card.label} label={card.label} value={card.value} />
          ))}
        </div>
      ) : (
        <div className="text-sm text-gray-400">暂无数据</div>
      )}
    </div>
  );
};

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState<DateValue | null>(() => today('Asia/Shanghai'));

  const date = useMemo(() => (selectedDate ? formatDate(selectedDate) : ''), [selectedDate]);

  const { adReportDailySummaryState: totalSummary, loading: totalLoading } = useAdReportDailySummaryState(
    date ? { date, platform: '' } : null,
  );
  const { adReportDailySummaryState: facebookSummary, loading: facebookLoading } = useAdReportDailySummaryState(
    date ? { date, platform: '1' } : null,
  );
  const { adReportDailySummaryState: tiktokSummary, loading: tiktokLoading } = useAdReportDailySummaryState(
    date ? { date, platform: '2' } : null,
  );

  const loading = totalLoading || facebookLoading || tiktokLoading;

  const handleDateChange = useCallback((nextDate: DateValue | null) => {
    setSelectedDate(nextDate);
  }, []);

  return (
    <div>
      <div className="text-lg font-semibold text-gray-700 mb-5">欢迎使用后台管理系统</div>
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span className="text-base text-gray-600">广告数据汇总</span>
        <SingleDatePicker
          className="w-full sm:w-72"
          value={selectedDate}
          onChange={handleDateChange}
        />
      </div>
      {loading ? (
        <div className="flex items-center justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <SummarySection title="Facebook" summary={facebookSummary} />
          <SummarySection title="TikTok" summary={tiktokSummary} />
          <SummarySection title="汇总" summary={totalSummary} />
        </div>
      )}
    </div>
  );
}
