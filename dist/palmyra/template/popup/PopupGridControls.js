import { handlekeyPress as e } from "../util/handlekeyPress.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { useEffect as r } from "react";
import { Button as i } from "@mantine/core";
import { ExportDataButton as a, FilterButton as o, QuickSearch as s } from "@palmyralabs/rt-forms-mantine";
//#region src/palmyra/template/popup/PopupGridControls.tsx
var c = (e) => e ? Object.values(e).filter((e) => e != null && e !== "").length : 0, l = (e) => e.addVisible !== !1 && (!e.aclCode || !e.aclCheck || e.aclCheck(e.aclCode)), u = (u) => {
	let { getPluginOptions: d, ...f } = u, p = d ? d() : {};
	r(() => {
		let t = e(() => u.setFormData({}), "n", { alt: !0 });
		return document.addEventListener("keydown", t), () => document.removeEventListener("keydown", t);
	}, [u.setFormData]);
	let m = p.exportFormats || f.exportOptions || { csv: "CSV" }, h = l(p), g = p.onNewClick || (() => u.setFormData({})), _ = c(p.filters);
	return /* @__PURE__ */ n("div", { children: [
		p.filterField,
		f.quickSearch && /* @__PURE__ */ t(s, {
			width: "200",
			queryRef: f.queryRef,
			columns: f.columns,
			...p.quickSearch
		}),
		/* @__PURE__ */ t(o, {
			...f,
			getPluginOptions: d
		}),
		_ > 0 && p.onClearFilters && /* @__PURE__ */ n(i, {
			variant: "subtle",
			className: "py-reset-button",
			onClick: p.onClearFilters,
			children: [
				"Clear filters (",
				_,
				")"
			]
		}),
		/* @__PURE__ */ t(a, {
			exportOption: m,
			visible: p.export?.visible,
			disabled: p.export?.disabled,
			queryRef: f.queryRef,
			...p.export
		}),
		p.customBtn,
		h && /* @__PURE__ */ t(i, {
			className: "py-action-button",
			onClick: g,
			...p.add,
			children: p.addText || "Add"
		})
	] });
};
//#endregion
export { u as PopupGridControls };
