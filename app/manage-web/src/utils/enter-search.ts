import { useEffect, useRef } from "react";

const POPUP_SELECTOR = [
  '[data-slot="autocomplete-popover"]',
  '[data-slot="select-popover"]',
  '[data-slot="combo-box-popover"]',
  '[data-slot="date-picker-popover"]',
  '[data-slot="date-range-picker-popover"]',
].join(", ");

/**
 * 列表页表单查询区域按回车触发查询。
 * 在文档捕获阶段监听，确保下拉选项、日期弹层内部以及失焦后按回车都能优先触发查询。
 */
export function useEnterSearch(callback: () => void) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.isComposing) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-slot="modal-dialog"]')) return;
      const shouldSearch =
        target.closest("[data-enter-search]") ||
        target === document.body ||
        target === document.documentElement ||
        target.closest(POPUP_SELECTOR);
      if (!shouldSearch) return;
      e.preventDefault();
      e.stopPropagation();
      callbackRef.current();
    };
    document.addEventListener("keydown", handler, true);
    return () => document.removeEventListener("keydown", handler, true);
  }, []);
}
