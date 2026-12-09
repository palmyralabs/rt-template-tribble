import { EmptyPanel as e } from "../widgets/EmptyPanel.js";
import { SummaryGridControls as t } from "./SummaryGridControls.js";
import '../../../assets/Layout.css';/* empty css                     */
import { getTitle as n } from "../util/TitleUtil.js";
import { useGridSelection as r } from "./useGridSelection.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { useRef as o } from "react";
import { PalmyraGrid as s } from "@palmyralabs/rt-forms-mantine";
import { useNavigate as c } from "react-router-dom";
import { StringFormat as l } from "@palmyralabs/ts-utils";
import { useGridColumnCustomizer as u } from "@palmyralabs/rt-forms";
//#region src/palmyra/template/form/SummaryGrid.tsx
function d(d) {
	let f = c(), p = d.idKey || "id", m = d.gridRef || o(null), h = o(null), g = o([]), _ = u({}), v = r({
		selectable: d.selectable,
		idKey: p,
		dataRef: g,
		onSelectionChange: d.onSelectionChange
	}), y = v.enabled ? {
		...d.customizer || _,
		getTableOptions: v.getTableOptions,
		preProcessColumns: v.preProcessColumns
	} : d.customizer, b = () => {
		d.getRowClass && h.current && h.current.querySelectorAll(".py-grid-data-row").forEach((e, t) => {
			let n = e, r = n.getAttribute("data-py-rowclass");
			r && r.split(" ").forEach((e) => e && n.classList.remove(e));
			let i = d.getRowClass(g.current[t]);
			i ? (i.split(" ").forEach((e) => e && n.classList.add(e)), n.setAttribute("data-py-rowclass", i)) : n.removeAttribute("data-py-rowclass");
		});
	}, x = (e, t) => {
		g.current = e || [], d.onDataChange && d.onDataChange(e, t), d.getRowClass && requestAnimationFrame(b);
	}, S = (e) => {
		if (d.onRowClick) {
			d.onRowClick(e);
			return;
		}
		if (d.navigatePath) {
			let t = typeof d.navigatePath == "function" ? d.navigatePath(e) : d.navigatePath;
			f(t);
			return;
		}
		let t = { id: e[p] }, n = d.clickTo || "view";
		f(l(n + "/{id}", t));
	}, C = () => {
		f("new");
	}, w = d.DataGridControls || t, T = d.EmptyChild || (() => /* @__PURE__ */ i(e, {})), E = d.disableRowClick ? () => {} : S;
	return /* @__PURE__ */ a("div", {
		className: "py-grid-container",
		ref: h,
		children: [v.enabled && d.selectionBarContent && v.selectedRows.length > 0 && /* @__PURE__ */ i("div", {
			className: "py-grid-selection-bar",
			children: d.selectionBarContent(v.selectedRows, v.clear)
		}), /* @__PURE__ */ i(s, {
			title: n(d.title, "grid"),
			lsKey: d.lsKey,
			columns: d.columns,
			pagination: d.pagination,
			pageSize: d.pageSize,
			getPluginOptions: d.getPluginOptions,
			defaultParams: d.defaultParams,
			DataGridControls: w,
			DataGridControlProps: {
				newRecord: C,
				exportOptions: d.exportOptions
			},
			DataGridPagination: d.DataGridPagination,
			EmptyChild: T,
			endPoint: d.options.endPoint,
			endPointOptions: d.options.endPointOptions,
			onRowClick: E,
			...d.options,
			onDataChange: x,
			onFetchFailure: d.onFetchFailure,
			initParams: d.filter ? { filter: d.filter } : void 0,
			ref: m,
			customizer: y,
			quickSearch: d.quickSearch,
			showFooter: d.showFooter,
			paginationPosition: d.paginationPosition,
			paginationOptions: d.paginationOptions,
			onFilterEvent: d.onFilterEvent,
			filterStrategy: d.filterStrategy,
			filterControllerRef: d.filterControllerRef,
			stickyHeader: d.stickyHeader,
			maxHeight: d.maxHeight,
			groupBy: d.groupBy,
			groupCollapsible: d.groupCollapsible,
			defaultCollapsedGroups: d.defaultCollapsedGroups,
			aggregations: d.aggregations,
			summaryLabel: d.summaryLabel,
			columnPinning: d.columnPinning,
			rowPinning: d.rowPinning,
			loadingOverlay: d.loadingOverlay,
			loader: d.loader,
			loadingText: d.loadingText,
			transformResult: d.transformResult,
			transformRequest: d.transformRequest
		})]
	});
}
//#endregion
export { d as SummaryGrid };
