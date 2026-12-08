import { jsx as e } from "react/jsx-runtime";
import { useEffect as t, useRef as n, useState as r } from "react";
import { Checkbox as i } from "@mantine/core";
import { getFilteredRowModel as a } from "@tanstack/react-table";
//#region src/palmyra/template/form/useGridSelection.tsx
var o = (o) => {
	let { selectable: s, idKey: c, dataRef: l, onSelectionChange: u } = o, [d, f] = r({}), p = n({}), m = !!s, h = s === "multi" || s === !0, g = (e) => {
		f((t) => {
			let n = typeof e == "function" ? e(t) : e;
			return Object.keys(n).forEach((e) => {
				if (n[e]) {
					let t = (l.current || []).find((t) => String(t[c]) === e);
					t && (p.current[e] = t);
				}
			}), Object.keys(p.current).forEach((e) => {
				n[e] || delete p.current[e];
			}), n;
		});
	}, _ = Object.keys(d).filter((e) => d[e]).map((e) => p.current[e]).filter(Boolean);
	return t(() => {
		m && u && u(_);
	}, [d]), {
		enabled: m,
		getTableOptions: () => ({
			state: { rowSelection: d },
			enableRowSelection: !0,
			enableMultiRowSelection: h,
			onRowSelectionChange: g,
			getRowId: (e) => String(e[c]),
			getFilteredRowModel: a(),
			debug: !1
		}),
		preProcessColumns: (t) => {
			let n = {
				id: "select",
				header: h ? ({ table: t }) => {
					let n = (() => {
						try {
							return t.getIsAllRowsSelected();
						} catch {
							return !1;
						}
					})(), r = (() => {
						try {
							return t.getIsSomeRowsSelected();
						} catch {
							return !1;
						}
					})();
					return /* @__PURE__ */ e(i, {
						size: "xs",
						checked: n,
						indeterminate: r,
						onChange: t.getToggleAllRowsSelectedHandler()
					});
				} : () => null,
				cell: ({ row: t }) => /* @__PURE__ */ e("div", {
					onClick: (e) => e.stopPropagation(),
					children: /* @__PURE__ */ e(i, {
						size: "xs",
						checked: t.getIsSelected(),
						disabled: !t.getCanSelect(),
						indeterminate: t.getIsSomeSelected(),
						onChange: t.getToggleSelectedHandler()
					})
				})
			};
			t.unshift(n);
		},
		selectedRows: _,
		clear: () => {
			f({}), p.current = {};
		}
	};
};
//#endregion
export { o as useGridSelection };
