import { handlekeyPress as e } from "../util/handlekeyPress.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { useEffect as r } from "react";
import { Button as i } from "@mantine/core";
import { DensityButton as a, ExportDataButton as o, FilterButton as s, QuickSearch as c } from "@palmyralabs/rt-forms-mantine";
//#region src/palmyra/template/popup/PopupGridControls.tsx
var l = (e) => e ? Object.values(e).filter((e) => e != null && e !== "").length : 0, u = (e) => e.addVisible !== !1 && (!e.aclCode || !e.aclCheck || e.aclCheck(e.aclCode)), d = (d) => {
	let { getPluginOptions: f, ...p } = d, m = f ? f() : {};
	r(() => {
		let t = e(() => d.setFormData({}), "n", { alt: !0 });
		return document.addEventListener("keydown", t), () => document.removeEventListener("keydown", t);
	}, [d.setFormData]);
	let h = m.density || {}, g = h.visible === !0 && typeof p.setDensity == "function", _ = m.exportFormats || p.exportOptions || { csv: "CSV" }, v = u(m), y = m.onNewClick || (() => d.setFormData({})), b = l(m.filters);
	return /* @__PURE__ */ n("div", { children: [
		m.filterField,
		p.quickSearch && /* @__PURE__ */ t(c, {
			width: "200",
			queryRef: p.queryRef,
			columns: p.columns,
			...m.quickSearch
		}),
		/* @__PURE__ */ t(s, {
			...p,
			getPluginOptions: f
		}),
		b > 0 && m.onClearFilters && /* @__PURE__ */ n(i, {
			variant: "subtle",
			className: "py-reset-button",
			onClick: m.onClearFilters,
			children: [
				"Clear filters (",
				b,
				")"
			]
		}),
		g && /* @__PURE__ */ t(a, {
			density: p.density,
			setDensity: p.setDensity,
			title: h.title,
			disabled: h.disabled
		}),
		/* @__PURE__ */ t(o, {
			exportOption: _,
			visible: m.export?.visible,
			disabled: m.export?.disabled,
			queryRef: p.queryRef,
			...m.export
		}),
		m.customBtn,
		v && /* @__PURE__ */ t(i, {
			className: "py-action-button",
			onClick: y,
			...m.add,
			children: m.addText || "Add"
		})
	] });
};
//#endregion
export { d as PopupGridControls };
