import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import { Button as r } from "@mantine/core";
import { ColumnChooserButton as i, ExportDataButton as a, FilterButton as o, QuickSearch as s } from "@palmyralabs/rt-forms-mantine";
//#region src/palmyra/template/form/SummaryGridControls.tsx
var c = (e) => e ? Object.values(e).filter((e) => e != null && e !== "").length : 0, l = (e) => e.addVisible !== !1 && (!e.aclCode || !e.aclCheck || e.aclCheck(e.aclCode)), u = (u) => {
	let { getPluginOptions: d, ...f } = u, p = d ? d() : {}, m = p.columnChooser || {}, h = m.visible !== !1 && Array.isArray(f.columns) && f.columns.length > 0, g = p.exportFormats || f.exportOptions || { csv: "CSV" }, _ = l(p), v = p.onNewClick || (() => u.newRecord()), y = c(p.filters);
	return /* @__PURE__ */ n(e, { children: [
		p.filterField,
		(f.quickSearch || p.quickSearch?.visible) && /* @__PURE__ */ t(s, {
			width: "200",
			queryRef: f.queryRef,
			columns: f.columns,
			...p.quickSearch,
			attribute: typeof f.quickSearch == "string" ? f.quickSearch : void 0,
			filterController: f.filterController
		}),
		/* @__PURE__ */ t(o, {
			...f,
			getPluginOptions: d
		}),
		y > 0 && p.onClearFilters && /* @__PURE__ */ n(r, {
			variant: "subtle",
			className: "py-reset-button",
			onClick: p.onClearFilters,
			children: [
				"Clear filters (",
				y,
				")"
			]
		}),
		h && /* @__PURE__ */ t(i, {
			columns: f.columns,
			tableRef: f.tableRef,
			title: m.title,
			ungroupedLabel: m.ungroupedLabel,
			width: m.width
		}),
		/* @__PURE__ */ t(a, {
			exportOption: g,
			visible: p.export?.visible,
			disabled: p.export?.disabled,
			queryRef: f.queryRef,
			...p.export
		}),
		p.customBtn,
		_ && /* @__PURE__ */ t(r, {
			onClick: v,
			...p.add,
			className: "py-action-button",
			children: p.addText || "Add"
		})
	] });
};
//#endregion
export { u as SummaryGridControls };
