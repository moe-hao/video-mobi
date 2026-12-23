import { useEffect } from "react";

/**
 * 为带有 mobile-stack 类名的表格，将表头文字写入每个单元格的 data-label，
 * 供移动端 CSS 将行渲染成卡片时显示字段名。
 */
export function useMobileTableLabels() {
  useEffect(() => {
    let raf = 0;

    const applyLabels = () => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      document.querySelectorAll<HTMLTableElement>("table.mobile-stack").forEach((table) => {
        const headers = Array.from(table.querySelectorAll<HTMLElement>("thead .table__column")).map(
          (th) => th.textContent?.trim() ?? ""
        );

        table.querySelectorAll<HTMLTableRowElement>("tbody tr").forEach((row) => {
          const cells = Array.from(
            new Set(Array.from(row.querySelectorAll<HTMLTableCellElement>(":scope > td, :scope > th, :scope > .table__cell")))
          );
          cells.forEach((cell, index) => {
            const label = cell.colSpan > 1 ? "" : headers[index] ?? "";
            if (cell.dataset.label !== label) {
              cell.dataset.label = label;
            }
            cell.classList.remove("is-wide");
          });

          if (!isMobile) return;

          // 单列放不下的字段自动占满整行，保持字段内部不折行
          cells.forEach((cell) => {
            if (cell.colSpan > 1 || cell.querySelector("button")) return;
            if (cell.scrollWidth > cell.clientWidth + 1) {
              cell.classList.add("is-wide");
            }
          });
        });
      });
    };

    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(applyLabels);
    };

    schedule();

    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);
}
