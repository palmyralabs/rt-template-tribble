import { jsxs as k, jsx as f } from "react/jsx-runtime";
import { useRef as m } from "react";
import { SummaryGridControls as z } from "./SummaryGridControls.js";
import { useNavigate as F } from "react-router-dom";
import { StringFormat as G } from "@palmyralabs/ts-utils";
import { useGridColumnCustomizer as O } from "@palmyralabs/rt-forms";
import '../../../assets/Layout.css';/* empty css                     */
import { PalmyraGrid as x } from "@palmyralabs/rt-forms-mantine";
import { getTitle as A } from "../util/TitleUtil.js";
import { useGridSelection as q } from "./useGridSelection.js";
function J(t) {
  const l = F(), u = t.idKey || "id", C = t.gridRef || m(null), r = m(null), c = m([]), h = O({}), e = q({
    selectable: t.selectable,
    idKey: u,
    dataRef: c,
    onSelectionChange: t.onSelectionChange
  }), w = e.enabled ? {
    ...t.customizer || h,
    getTableOptions: e.getTableOptions,
    preProcessColumns: e.preProcessColumns
  } : t.customizer, P = () => {
    if (!t.getRowClass || !r.current) return;
    r.current.querySelectorAll(".py-grid-data-row").forEach((o, s) => {
      const n = o, g = n.getAttribute("data-py-rowclass");
      g && g.split(" ").forEach((a) => a && n.classList.remove(a));
      const d = t.getRowClass(c.current[s]);
      d ? (d.split(" ").forEach((a) => a && n.classList.add(a)), n.setAttribute("data-py-rowclass", d)) : n.removeAttribute("data-py-rowclass");
    });
  }, R = (i, o) => {
    c.current = i || [], t.onDataChange && t.onDataChange(i, o), t.getRowClass && requestAnimationFrame(P);
  }, y = (i) => {
    if (t.onRowClick) {
      t.onRowClick(i);
      return;
    }
    if (t.navigatePath) {
      const n = typeof t.navigatePath == "function" ? t.navigatePath(i) : t.navigatePath;
      l(n);
      return;
    }
    const o = { id: i[u] }, s = t.clickTo || "view";
    l(G(s + "/{id}", o));
  }, v = () => {
    l("new");
  }, b = t.DataGridControls || z, S = t.disableRowClick ? () => {
  } : y;
  return /* @__PURE__ */ k("div", { className: "py-grid-container", ref: r, children: [
    e.enabled && t.selectionBarContent && e.selectedRows.length > 0 && /* @__PURE__ */ f("div", { className: "py-grid-selection-bar", children: t.selectionBarContent(e.selectedRows, e.clear) }),
    /* @__PURE__ */ f(
      x,
      {
        title: A(t.title, "grid"),
        lsKey: t.lsKey,
        columns: t.columns,
        pagination: t.pagination,
        pageSize: t.pageSize,
        getPluginOptions: t.getPluginOptions,
        defaultParams: t.defaultParams,
        DataGridControls: b,
        DataGridControlProps: { newRecord: v, exportOptions: t.exportOptions },
        endPoint: t.options.endPoint,
        endPointOptions: t.options.endPointOptions,
        onRowClick: S,
        ...t.options,
        onDataChange: R,
        onFetchFailure: t.onFetchFailure,
        initParams: t.filter ? { filter: t.filter } : void 0,
        ref: C,
        customizer: w,
        quickSearch: t.quickSearch,
        showFooter: t.showFooter
      }
    )
  ] });
}
export {
  J as SummaryGrid
};
