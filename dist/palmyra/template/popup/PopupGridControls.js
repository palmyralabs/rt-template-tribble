import { jsxs as c, jsx as i } from "react/jsx-runtime";
import { QuickSearch as m, FilterButton as f, ExportDataButton as h } from "@palmyralabs/rt-forms-mantine";
import { Button as l } from "@mantine/core";
import { useEffect as C } from "react";
import { handlekeyPress as b } from "../util/handlekeyPress.js";
const k = (t) => t ? Object.values(t).filter((o) => o != null && o !== "").length : 0, x = (t) => t.addVisible !== !1 && (!t.aclCode || !t.aclCheck || t.aclCheck(t.aclCode)), w = (t) => {
  const { getPluginOptions: o, ...r } = t, e = o ? o() : {};
  C(() => {
    const s = b(() => t.setFormData({}), "n", { alt: !0 });
    return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
  }, [t.setFormData]);
  const a = e.exportFormats || r.exportOptions || { csv: "CSV" }, d = x(e), u = e.onNewClick || (() => t.setFormData({})), n = k(e.filters);
  return /* @__PURE__ */ c("div", { children: [
    e.filterField,
    r.quickSearch && /* @__PURE__ */ i(
      m,
      {
        width: "200",
        queryRef: r.queryRef,
        columns: r.columns,
        ...e.quickSearch
      }
    ),
    /* @__PURE__ */ i(f, { ...r }),
    n > 0 && e.onClearFilters && /* @__PURE__ */ c(l, { variant: "subtle", className: "py-reset-button", onClick: e.onClearFilters, children: [
      "Clear filters (",
      n,
      ")"
    ] }),
    /* @__PURE__ */ i(
      h,
      {
        exportOption: a,
        visible: e.export?.visible,
        disabled: e.export?.disabled,
        queryRef: r.queryRef,
        ...e.export
      }
    ),
    e.customBtn,
    d && /* @__PURE__ */ i(l, { className: "py-action-button", onClick: u, ...e.add, children: e.addText || "Add" })
  ] });
};
export {
  w as PopupGridControls
};
