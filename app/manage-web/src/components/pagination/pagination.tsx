import { ListBox, Pagination, Select } from "@heroui/react";
import { memo, useCallback, useMemo } from "react";

interface TablePaginationProps {
  page: number;
  size: number;
  total: number;
  sizeOptions?: number[];
  onPageChange: (page: number) => void;
  onSizeChange?: (size: number) => void;
}

export default memo(function TablePagination({ page, size, total, sizeOptions = [], onPageChange, onSizeChange }: TablePaginationProps) {
  const totalPages = Math.ceil(total / size);

  const availableSizes = useMemo(() => {
    const merged = new Set([size, ...sizeOptions]);
    return Array.from(merged).sort((a, b) => a - b);
  }, [size, sizeOptions]);

  const pageNumbers = useMemo(() => {
    const pages: (number | string)[] = [];
    const start = Math.max(1, page - 3);
    const end = Math.min(totalPages, page + 3);

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('...');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  }, [page, totalPages]);

  const handleSizeChange = useCallback((value: unknown) => {
    onSizeChange?.(Number(value));
  }, [onSizeChange]);

  const handlePrev = useCallback(() => onPageChange?.(page - 1), [onPageChange, page]);
  const handleNext = useCallback(() => onPageChange?.(page + 1), [onPageChange, page]);

  return (
    <div className="mt-1 table-pagination">
      <Pagination>
        <Pagination.Summary>
          <span className="font-medium text-gray-700">共 {total} 条</span>
          <span>第 {totalPages > 0 ? page : 0}/{totalPages} 页</span>
          <span className="inline-flex items-center gap-1">
            每页
            <Select
              variant="secondary"
              aria-label="page-size"
              key={size.toString()}
              className="text-sm"
              defaultValue={size.toString()}
              onChange={handleSizeChange}
            >
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  {availableSizes.map((o) => (
                    <ListBox.Item key={o} id={o.toString()} textValue={o.toString()}>{o}</ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
            条
          </span>
        </Pagination.Summary>
        <div className="flex flex-wrap items-center gap-2">
          <Pagination.Content>
            {page > 1 && (
              <Pagination.Item>
                <Pagination.Previous onPress={handlePrev}>
                  <Pagination.PreviousIcon />
                  <span className="hidden sm:inline">上一页</span>
                </Pagination.Previous>
              </Pagination.Item>
            )}
            {pageNumbers.map((p, index) => (
              p === '...' ? (
                <Pagination.Item key={`ellipsis-${index}`}>
                  <Pagination.Ellipsis />
                </Pagination.Item>
              ) : (
                <Pagination.Item key={p}>
                  <Pagination.Link
                    isActive={p === page}
                    onPress={() => onPageChange?.(p as number)}
                  >
                    {p}
                  </Pagination.Link>
                </Pagination.Item>
              )
            ))}
            {page < totalPages && (
              <Pagination.Item>
                <Pagination.Next onPress={handleNext}>
                  <span className="hidden sm:inline">下一页</span>
                  <Pagination.NextIcon />
                </Pagination.Next>
              </Pagination.Item>
            )}
          </Pagination.Content>
        </div>
      </Pagination>
    </div>
  );
});
