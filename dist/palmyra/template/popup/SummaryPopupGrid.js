import { jsxs as z, jsx as s } from "react/jsx-runtime";
import { useRef as m, useEffect as G } from "react";
import { topic as n } from "@palmyralabs/ts-utils";
import { useGridColumnCustomizer as N } from "@palmyralabs/rt-forms";
import { PalmyraGrid as O } from "@palmyralabs/rt-forms-mantine";
import { SummaryDialogForm as k } from "./SummaryDialogForm.js";
import { SummaryDrawerForm as T } from "./SummaryDrawerForm.js";
import { PopupGridControls as x } from "./PopupGridControls.js";
import { useGridSelection as K } from "../form/useGridSelection.js";
import '../../../assets/Layout.css';/* empty css                     */
import { getTitle as H } from "../util/TitleUtil.js";
function U(e) {
  const g = e.pageName + "/viewPage", f = e.pageName + "/newPage", C = e.pageName + "/refresh", b = e.popup || "drawer", r = m(null), o = e.gridRef || m(null), h = e.idKey || "id", u = m([]), P = N({}), i = K({
    selectable: e.selectable,
    idKey: h,
    dataRef: u,
    onSelectionChange: e.onSelectionChange
  }), w = i.enabled ? {
    ...e.customizer || P,
    getTableOptions: i.getTableOptions,
    preProcessColumns: i.preProcessColumns
  } : e.customizer, D = (t, c) => {
    u.current = t || [], e.onDataChange && e.onDataChange(t, c);
  };
  G(() => {
    var t = n.subscribe(g, (d, l) => {
      a(l);
    }), c = n.subscribe(C, (d) => {
      o.current && o.current.refresh();
    }), v = n.subscribe(f, (d, l) => {
      a(l);
    });
    return () => {
      n.unsubscribe(t), n.unsubscribe(v), n.unsubscribe(c);
    };
  }, []);
  const F = (t) => {
    a(t);
  }, a = (t) => {
    r.current && r.current.setData(t);
  }, y = e.DataGridControls || x, R = b == "drawer" ? T : k, S = e.disableRowClick ? () => {
  } : F;
  return /* @__PURE__ */ z("div", { className: "py-grid-container", children: [
    i.enabled && e.selectionBarContent && i.selectedRows.length > 0 && /* @__PURE__ */ s("div", { className: "py-grid-selection-bar", children: e.selectionBarContent(i.selectedRows, i.clear) }),
    /* @__PURE__ */ s(
      O,
      {
        title: H(e.title, "grid"),
        columns: e.columns,
        DataGridControlProps: { setFormData: a, exportOptions: e.exportOptions },
        pagination: e.pagination,
        onDataChange: D,
        lsKey: e.lsKey,
        DataGridControls: y,
        onRowClick: S,
        defaultParams: e.defaultParams,
        endPoint: e.options.endPoint,
        endPointOptions: e.options.endPointOptions,
        pageSize: e.pageSize,
        ...e.options,
        getPluginOptions: e.getPluginOptions,
        onFetchFailure: e.onFetchFailure,
        initParams: e.filter ? { filter: e.filter } : void 0,
        ref: o,
        customizer: w,
        quickSearch: e.quickSearch,
        showFooter: e.showFooter
      }
    ),
    /* @__PURE__ */ s(R, { ...e, gridRef: o, ref: r })
  ] });
}
export {
  U as SummaryPopupGrid
};
