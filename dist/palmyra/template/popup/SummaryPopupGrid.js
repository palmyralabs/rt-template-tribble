import '../../../assets/Layout.css';/* empty css                     */
import { getTitle as e } from "../util/TitleUtil.js";
import { useGridSelection as t } from "../form/useGridSelection.js";
import { SummaryDialogForm as n } from "./SummaryDialogForm.js";
import { SummaryDrawerForm as r } from "./SummaryDrawerForm.js";
import { PopupGridControls as i } from "./PopupGridControls.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { useEffect as s, useRef as c } from "react";
import { PalmyraGrid as l } from "@palmyralabs/rt-forms-mantine";
import { topic as u } from "@palmyralabs/ts-utils";
import { useGridColumnCustomizer as d } from "@palmyralabs/rt-forms";
//#region src/palmyra/template/popup/SummaryPopupGrid.tsx
function f(f) {
	let p = f.pageName + "/viewPage", m = f.pageName + "/newPage", h = f.pageName + "/refresh", g = f.popup || "drawer", _ = c(null), v = f.gridRef || c(null), y = f.idKey || "id", b = c([]), x = d({}), S = t({
		selectable: f.selectable,
		idKey: y,
		dataRef: b,
		onSelectionChange: f.onSelectionChange
	}), C = S.enabled ? {
		...f.customizer || x,
		getTableOptions: S.getTableOptions,
		preProcessColumns: S.preProcessColumns
	} : f.customizer, w = (e, t) => {
		b.current = e || [], f.onDataChange && f.onDataChange(e, t);
	};
	s(() => {
		var e = u.subscribe(p, (e, t) => {
			E(t);
		}), t = u.subscribe(h, (e) => {
			v.current && v.current.refresh();
		}), n = u.subscribe(m, (e, t) => {
			E(t);
		});
		return () => {
			u.unsubscribe(e), u.unsubscribe(n), u.unsubscribe(t);
		};
	}, []);
	let T = (e) => {
		E(e);
	}, E = (e) => {
		_.current && _.current.setData(e);
	}, D = f.DataGridControls || i, O = g == "drawer" ? r : n, k = f.disableRowClick ? () => {} : T;
	return /* @__PURE__ */ o("div", {
		className: "py-grid-container",
		children: [
			S.enabled && f.selectionBarContent && S.selectedRows.length > 0 && /* @__PURE__ */ a("div", {
				className: "py-grid-selection-bar",
				children: f.selectionBarContent(S.selectedRows, S.clear)
			}),
			/* @__PURE__ */ a(l, {
				title: e(f.title, "grid"),
				columns: f.columns,
				DataGridControlProps: {
					setFormData: E,
					exportOptions: f.exportOptions
				},
				pagination: f.pagination,
				onDataChange: w,
				lsKey: f.lsKey,
				DataGridControls: D,
				onRowClick: k,
				defaultParams: f.defaultParams,
				endPoint: f.options.endPoint,
				endPointOptions: f.options.endPointOptions,
				pageSize: f.pageSize,
				...f.options,
				getPluginOptions: f.getPluginOptions,
				onFetchFailure: f.onFetchFailure,
				initParams: f.filter ? { filter: f.filter } : void 0,
				ref: v,
				customizer: C,
				quickSearch: f.quickSearch,
				showFooter: f.showFooter,
				paginationPosition: f.paginationPosition,
				paginationOptions: f.paginationOptions,
				onFilterEvent: f.onFilterEvent,
				filterStrategy: f.filterStrategy,
				filterControllerRef: f.filterControllerRef,
				stickyHeader: f.stickyHeader,
				maxHeight: f.maxHeight,
				groupBy: f.groupBy,
				groupCollapsible: f.groupCollapsible,
				defaultCollapsedGroups: f.defaultCollapsedGroups,
				aggregations: f.aggregations,
				summaryLabel: f.summaryLabel,
				columnPinning: f.columnPinning,
				rowPinning: f.rowPinning,
				loadingOverlay: f.loadingOverlay,
				loader: f.loader,
				loadingText: f.loadingText,
				transformResult: f.transformResult,
				transformRequest: f.transformRequest
			}),
			/* @__PURE__ */ a(O, {
				...f,
				gridRef: v,
				ref: _
			})
		]
	});
}
//#endregion
export { f as SummaryPopupGrid };
