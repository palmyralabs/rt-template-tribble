import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import { Button as r } from "@mantine/core";
import { ColumnChooserButton as i, DensityButton as a, ExportDataButton as o, FilterButton as s, QuickSearch as c } from "@palmyralabs/rt-forms-mantine";
//#region src/palmyra/template/form/SummaryGridControls.tsx
var l = (e) => e ? Object.values(e).filter((e) => e != null && e !== "").length : 0, u = (e) => e.addVisible !== !1 && (!e.aclCode || !e.aclCheck || e.aclCheck(e.aclCode)), d = (d) => {
	let { getPluginOptions: f, ...p } = d, m = f ? f() : {}, h = m.columnChooser || {}, g = h.visible !== !1 && Array.isArray(p.columns) && p.columns.length > 0, _ = m.density || {}, v = _.visible === !0 && typeof p.setDensity == "function", y = m.exportFormats || p.exportOptions || { csv: "CSV" }, b = u(m), x = m.onNewClick || (() => d.newRecord()), S = l(m.filters);
	return /* @__PURE__ */ n(e, { children: [
		m.filterField,
		(p.quickSearch || m.quickSearch?.visible) && /* @__PURE__ */ t(c, {
			width: "200",
			queryRef: p.queryRef,
			columns: p.columns,
			...m.quickSearch,
			attribute: typeof p.quickSearch == "string" ? p.quickSearch : void 0,
			filterController: p.filterController
		}),
		/* @__PURE__ */ t(s, {
			...p,
			getPluginOptions: f
		}),
		S > 0 && m.onClearFilters && /* @__PURE__ */ n(r, {
			variant: "subtle",
			className: "py-reset-button",
			onClick: m.onClearFilters,
			children: [
				"Clear filters (",
				S,
				")"
			]
		}),
		g && /* @__PURE__ */ t(i, {
			columns: p.columns,
			tableRef: p.tableRef,
			title: h.title,
			ungroupedLabel: h.ungroupedLabel,
			width: h.width
		}),
		v && /* @__PURE__ */ t(a, {
			density: p.density,
			setDensity: p.setDensity,
			title: _.title,
			disabled: _.disabled
		}),
		/* @__PURE__ */ t(o, {
			exportOption: y,
			visible: m.export?.visible,
			disabled: m.export?.disabled,
			queryRef: p.queryRef,
			...m.export
		}),
		m.customBtn,
		b && /* @__PURE__ */ t(r, {
			onClick: x,
			...m.add,
			className: "py-action-button",
			children: m.addText || "Add"
		})
	] });
};
//#endregion
export { d as SummaryGridControls };
