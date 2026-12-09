import { EmptyPanel as e } from "../widgets/EmptyPanel.js";
import '../../../assets/Layout.css';/* empty css                     */
import { getTitle as t } from "../util/TitleUtil.js";
import { useGridSelection as n } from "../form/useGridSelection.js";
import { SummaryDialogForm as r } from "./SummaryDialogForm.js";
import { SummaryDrawerForm as i } from "./SummaryDrawerForm.js";
import { PopupGridControls as a } from "./PopupGridControls.js";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { useEffect as c, useRef as l } from "react";
import { PalmyraGrid as u } from "@palmyralabs/rt-forms-mantine";
import { topic as d } from "@palmyralabs/ts-utils";
import { useGridColumnCustomizer as f } from "@palmyralabs/rt-forms";
//#region src/palmyra/template/popup/SummaryPopupGrid.tsx
function p(p) {
	let m = p.pageName + "/viewPage", h = p.pageName + "/newPage", g = p.pageName + "/refresh", _ = p.popup || "drawer", v = l(null), y = p.gridRef || l(null), b = p.idKey || "id", x = l([]), S = f({}), C = n({
		selectable: p.selectable,
		idKey: b,
		dataRef: x,
		onSelectionChange: p.onSelectionChange
	}), w = C.enabled ? {
		...p.customizer || S,
		getTableOptions: C.getTableOptions,
		preProcessColumns: C.preProcessColumns
	} : p.customizer, T = (e, t) => {
		x.current = e || [], p.onDataChange && p.onDataChange(e, t);
	};
	c(() => {
		var e = d.subscribe(m, (e, t) => {
			D(t);
		}), t = d.subscribe(g, (e) => {
			y.current && y.current.refresh();
		}), n = d.subscribe(h, (e, t) => {
			D(t);
		});
		return () => {
			d.unsubscribe(e), d.unsubscribe(n), d.unsubscribe(t);
		};
	}, []);
	let E = (e) => {
		D(e);
	}, D = (e) => {
		v.current && v.current.setData(e);
	}, O = p.DataGridControls || a, k = _ == "drawer" ? i : r, A = p.EmptyChild || (() => /* @__PURE__ */ o(e, {})), j = p.disableRowClick ? () => {} : E;
	return /* @__PURE__ */ s("div", {
		className: "py-grid-container",
		children: [
			C.enabled && p.selectionBarContent && C.selectedRows.length > 0 && /* @__PURE__ */ o("div", {
				className: "py-grid-selection-bar",
				children: p.selectionBarContent(C.selectedRows, C.clear)
			}),
			/* @__PURE__ */ o(u, {
				title: t(p.title, "grid"),
				columns: p.columns,
				DataGridControlProps: {
					setFormData: D,
					exportOptions: p.exportOptions
				},
				pagination: p.pagination,
				onDataChange: T,
				lsKey: p.lsKey,
				DataGridControls: O,
				DataGridPagination: p.DataGridPagination,
				EmptyChild: A,
				onRowClick: j,
				defaultParams: p.defaultParams,
				endPoint: p.options.endPoint,
				endPointOptions: p.options.endPointOptions,
				pageSize: p.pageSize,
				...p.options,
				getPluginOptions: p.getPluginOptions,
				onFetchFailure: p.onFetchFailure,
				initParams: p.filter ? { filter: p.filter } : void 0,
				ref: y,
				customizer: w,
				quickSearch: p.quickSearch,
				showFooter: p.showFooter,
				paginationPosition: p.paginationPosition,
				paginationOptions: p.paginationOptions,
				onFilterEvent: p.onFilterEvent,
				filterStrategy: p.filterStrategy,
				filterControllerRef: p.filterControllerRef,
				stickyHeader: p.stickyHeader,
				maxHeight: p.maxHeight,
				groupBy: p.groupBy,
				groupCollapsible: p.groupCollapsible,
				defaultCollapsedGroups: p.defaultCollapsedGroups,
				aggregations: p.aggregations,
				summaryLabel: p.summaryLabel,
				columnPinning: p.columnPinning,
				rowPinning: p.rowPinning,
				loadingOverlay: p.loadingOverlay,
				loader: p.loader,
				loadingText: p.loadingText,
				transformResult: p.transformResult,
				transformRequest: p.transformRequest
			}),
			/* @__PURE__ */ o(k, {
				...p,
				gridRef: y,
				ref: v
			})
		]
	});
}
//#endregion
export { p as SummaryPopupGrid };
