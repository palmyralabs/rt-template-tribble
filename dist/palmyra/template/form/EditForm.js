import { getTitle as e } from "../util/TitleUtil.js";
import { n as t } from "../../../chunks/io.js";
import { t as n } from "../../../chunks/fa.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useRef as a, useState as o } from "react";
import { Button as s } from "@mantine/core";
import { useNavigate as c } from "react-router-dom";
import { PalmyraEditForm as l } from "@palmyralabs/rt-forms";
import { toast as u } from "react-toastify";
//#region src/palmyra/template/form/EditForm.tsx
function d(d) {
	let f = c(), [p, m] = o(!1), h = d.formRef ? d.formRef : a(null), g = d.id, _ = d.pageName, v = !d.aclCode || !d.aclCheck || d.aclCheck(d.aclCode), y = () => {
		u.error("Something went wrong Please try again later.. ");
	}, b = (e, t) => {
		let n = {
			...e?.current?.getData() || {},
			...t || {}
		};
		return e.current?.setData(n), n;
	}, x = () => {
		v ? (d.customRequestData && b(h, d.customRequestData), (d.saveOverride ? d.saveOverride(h.current?.getData()) : h.current.saveData()).then((e) => {
			e && (d.successMsg && u.success(d.successMsg), d.onSaveSuccess && d.onSaveSuccess(e), f("../" + _));
		}).catch((e) => {
			d.onSaveFailure && d.onSaveFailure(e), e.response && e.response.status === 500 && y();
		})) : u.error("You do not have permission to perform this action");
	}, S = (e) => (d.onDataRefresh && d.onDataRefresh(e), d.onQueryData ? d.onQueryData(e) : e), C = (e) => {
		e.ctrlKey && e.key === "s" && (e.preventDefault(), p && !d.saveDisabled && x());
	}, w = !(p && v) || !!d.saveDisabled;
	return /* @__PURE__ */ r("div", {
		className: "py-form-container",
		children: /* @__PURE__ */ i("form", {
			onKeyDown: C,
			children: [
				/* @__PURE__ */ i("div", {
					className: "py-form-header-container",
					children: [/* @__PURE__ */ r("div", { children: e(d.title, "edit") }), /* @__PURE__ */ r("div", {
						className: "py-form-header-button-container",
						children: d.customBtn
					})]
				}),
				d.headerContent,
				/* @__PURE__ */ r(l, {
					mode: "edit",
					id: g,
					...d.options,
					onQueryData: S,
					errorVariant: d.errorVariant,
					onValidChange: m,
					ref: h,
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
						disabled: w,
						className: w ? "py-disabled-button" : "py-filled-button",
						onClick: x,
						leftSection: /* @__PURE__ */ r(n, { className: "py-button-icon" }),
						children: [/* @__PURE__ */ r("u", { children: "S" }), "ave"]
					})]
				})
			]
		})
	});
}
//#endregion
export { d as EditForm };
