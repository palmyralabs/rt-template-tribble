import { jsxs as n, Fragment as h, jsx as r } from "react/jsx-runtime";
import { QuickSearch as C, FilterButton as b, ColumnChooserButton as f, ExportDataButton as x } from "@palmyralabs/rt-forms-mantine";
import { Button as i } from "@mantine/core";
const p = (t) => t ? Object.values(t).filter((l) => l != null && l !== "").length : 0, y = (t) => t.addVisible !== !1 && (!t.aclCode || !t.aclCheck || t.aclCheck(t.aclCode)), R = (t) => {
  const { getPluginOptions: l, ...o } = t, e = l ? l() : {}, s = e.columnChooser || {}, a = s.visible !== !1 && Array.isArray(o.columns) && o.columns.length > 0, d = e.exportFormats || o.exportOptions || { csv: "CSV" }, u = y(e), m = e.onNewClick || (() => t.newRecord()), c = p(e.filters);
  return /* @__PURE__ */ n(h, { children: [
    e.filterField,
    o.quickSearch && /* @__PURE__ */ r(
      C,
      {
        width: "200",
        queryRef: o.queryRef,
        columns: o.columns,
        ...e.quickSearch
      }
    ),
    /* @__PURE__ */ r(b, { ...o }),
    c > 0 && e.onClearFilters && /* @__PURE__ */ n(i, { variant: "subtle", className: "py-reset-button", onClick: e.onClearFilters, children: [
      "Clear filters (",
      c,
      ")"
    ] }),
    a && /* @__PURE__ */ r(
      f,
      {
        columns: o.columns,
        tableRef: o.tableRef,
        title: s.title,
        ungroupedLabel: s.ungroupedLabel,
        width: s.width
      }
    ),
    /* @__PURE__ */ r(
      x,
      {
        exportOption: d,
        visible: e.export?.visible,
        disabled: e.export?.disabled,
        queryRef: o.queryRef,
        ...e.export
      }
    ),
    e.customBtn,
    u && /* @__PURE__ */ r(
      i,
      {
        onClick: m,
        ...e.add,
        className: "py-action-button",
        children: e.addText || "Add"
      }
    )
  ] });
};
export {
  R as SummaryGridControls
};
