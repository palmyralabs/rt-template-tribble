import { getTitle as e } from "../util/TitleUtil.js";
import { n as t } from "../../../chunks/io.js";
import { t as n } from "../../../chunks/fa.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useRef as a, useState as o } from "react";
import { Button as s } from "@mantine/core";
import { useNavigate as c } from "react-router-dom";
import { PalmyraNewForm as l } from "@palmyralabs/rt-forms";
import { toast as u } from "react-toastify";
//#region src/palmyra/template/form/NewForm.tsx
function d(d) {
	let f = c(), [p, m] = o(!1), h = d.formRef ? d.formRef : a(null), g = d.initialData || {}, _ = d.pageName, v = d.errorText, y = !d.aclCode || !d.aclCheck || d.aclCheck(d.aclCode), b = () => {
		u.error("Something went wrong Please try again later.. ");
	}, x = () => {
		v ? u.error(v) : u.error("Data Already Exit");
	}, S = (e, t) => {
		let n = {
			...e?.current?.getData() || {},
			...t || {}
		};
		return e.current?.setData(n), n;
	}, C = () => {
		y ? (d.customRequestData && S(h, d.customRequestData), (d.saveOverride ? d.saveOverride(h.current?.getData()) : h.current.saveData()).then(async (e) => {
			if (e) return d.successMsg && u.success(d.successMsg), d.onSaveSuccess && await d.onSaveSuccess(e), f("../" + _);
		}).catch((e) => {
			d.onSaveFailure && d.onSaveFailure(e), e.response && e.response.status === 400 ? x() : e.response && e.response.status === 500 && b();
		})) : u.error("You do not have permission to perform this action");
	}, w = (e) => {
		e.ctrlKey && e.key === "s" && (e.preventDefault(), p && !d.saveDisabled && C());
	}, T = !(p && y) || !!d.saveDisabled;
	return /* @__PURE__ */ r("div", {
		className: "py-form-container",
		children: /* @__PURE__ */ i("form", {
			onKeyDown: w,
			children: [
				/* @__PURE__ */ i("div", {
					className: "py-form-header-container",
					children: [/* @__PURE__ */ r("div", { children: e(d.title, "new") }), /* @__PURE__ */ r("div", {
						className: "py-form-header-button-container",
						children: d.customBtn
					})]
				}),
				d.headerContent,
				/* @__PURE__ */ r(l, {
					onValidChange: m,
					...d.options,
					errorVariant: d.errorVariant,
					ref: h,
					initialData: g,
					children: d.children
				}),
				/* @__PURE__ */ i("div", {
					className: "py-form-footer",
					children: [/* @__PURE__ */ r(s, {
						className: "py-cancel-filled-button",
						onClick: () => window.history.back(),
						leftSection: /* @__PURE__ */ r(t, { className: "py-button-icon" }),
						children: "Cancel"
					}), /* @__PURE__ */ i(s, {
						disabled: T,
						className: T ? "py-disabled-button" : "py-filled-button",
						onClick: C,
						leftSection: /* @__PURE__ */ r(n, { className: "py-button-icon" }),
						children: [/* @__PURE__ */ r("u", { children: "S" }), "ave"]
					})]
				})
			]
		})
	});
}
//#endregion
export { d as NewForm };
