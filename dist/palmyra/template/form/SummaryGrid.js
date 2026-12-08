import { SummaryGridControls as e } from "./SummaryGridControls.js";
import '../../../assets/Layout.css';/* empty css                     */
import { getTitle as t } from "../util/TitleUtil.js";
import { useGridSelection as n } from "./useGridSelection.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useRef as a } from "react";
import { PalmyraGrid as o } from "@palmyralabs/rt-forms-mantine";
import { useNavigate as s } from "react-router-dom";
import { StringFormat as c } from "@palmyralabs/ts-utils";
import { useGridColumnCustomizer as l } from "@palmyralabs/rt-forms";
//#region src/palmyra/template/form/SummaryGrid.tsx
function u(u) {
	let d = s(), f = u.idKey || "id", p = u.gridRef || a(null), m = a(null), h = a([]), g = l({}), _ = n({
		selectable: u.selectable,
		idKey: f,
		dataRef: h,
		onSelectionChange: u.onSelectionChange
	}), v = _.enabled ? {
		...u.customizer || g,
		getTableOptions: _.getTableOptions,
		preProcessColumns: _.preProcessColumns
	} : u.customizer, y = () => {
		u.getRowClass && m.current && m.current.querySelectorAll(".py-grid-data-row").forEach((e, t) => {
			let n = e, r = n.getAttribute("data-py-rowclass");
			r && r.split(" ").forEach((e) => e && n.classList.remove(e));
			let i = u.getRowClass(h.current[t]);
			i ? (i.split(" ").forEach((e) => e && n.classList.add(e)), n.setAttribute("data-py-rowclass", i)) : n.removeAttribute("data-py-rowclass");
		});
	}, b = (e, t) => {
		h.current = e || [], u.onDataChange && u.onDataChange(e, t), u.getRowClass && requestAnimationFrame(y);
	}, x = (e) => {
		if (u.onRowClick) {
			u.onRowClick(e);
			return;
		}
		if (u.navigatePath) {
			let t = typeof u.navigatePath == "function" ? u.navigatePath(e) : u.navigatePath;
			d(t);
			return;
		}
		let t = { id: e[f] }, n = u.clickTo || "view";
		d(c(n + "/{id}", t));
	}, S = () => {
		d("new");
	}, C = u.DataGridControls || e, w = u.disableRowClick ? () => {} : x;
	return /* @__PURE__ */ i("div", {
		className: "py-grid-container",
		ref: m,
		children: [_.enabled && u.selectionBarContent && _.selectedRows.length > 0 && /* @__PURE__ */ r("div", {
			className: "py-grid-selection-bar",
			children: u.selectionBarContent(_.selectedRows, _.clear)
		}), /* @__PURE__ */ r(o, {
			title: t(u.title, "grid"),
			lsKey: u.lsKey,
			columns: u.columns,
			pagination: u.pagination,
			pageSize: u.pageSize,
			getPluginOptions: u.getPluginOptions,
			defaultParams: u.defaultParams,
			DataGridControls: C,
			DataGridControlProps: {
				newRecord: S,
				exportOptions: u.exportOptions
			},
			endPoint: u.options.endPoint,
			endPointOptions: u.options.endPointOptions,
			onRowClick: w,
			...u.options,
			onDataChange: b,
			onFetchFailure: u.onFetchFailure,
			initParams: u.filter ? { filter: u.filter } : void 0,
			ref: p,
			customizer: v,
			quickSearch: u.quickSearch,
			showFooter: u.showFooter,
			paginationPosition: u.paginationPosition,
			paginationOptions: u.paginationOptions,
			onFilterEvent: u.onFilterEvent,
			filterStrategy: u.filterStrategy,
			filterControllerRef: u.filterControllerRef,
			stickyHeader: u.stickyHeader,
			maxHeight: u.maxHeight,
			groupBy: u.groupBy,
			groupCollapsible: u.groupCollapsible,
			defaultCollapsedGroups: u.defaultCollapsedGroups,
			aggregations: u.aggregations,
			summaryLabel: u.summaryLabel,
			columnPinning: u.columnPinning,
			rowPinning: u.rowPinning,
			loadingOverlay: u.loadingOverlay,
			loader: u.loader,
			loadingText: u.loadingText,
			transformResult: u.transformResult,
			transformRequest: u.transformRequest
		})]
	});
}
//#endregion
export { u as SummaryGrid };
