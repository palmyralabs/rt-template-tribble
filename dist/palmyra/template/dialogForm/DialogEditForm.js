import { getTitle as e } from "../util/TitleUtil.js";
import { n as t } from "../../../chunks/io.js";
import { t as n } from "../../../chunks/fa.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useRef as a, useState as o } from "react";
import { Button as s, Modal as c } from "@mantine/core";
import { topic as l } from "@palmyralabs/ts-utils";
import { PalmyraEditForm as u } from "@palmyralabs/rt-forms";
import { toast as d } from "react-toastify";
//#region src/palmyra/template/dialogForm/DialogEditForm.tsx
var f = (f) => {
	let { onClose: p, open: m, onRefresh: h, size: g, refreshTopic: _ } = f, [v, y] = o(!1), b = f.formRef ? f.formRef : a(null), x = !f.aclCode || !f.aclCheck || f.aclCheck(f.aclCode), S = () => {
		x ? (f.saveOverride ? f.saveOverride(b.current?.getData()) : b.current.saveData()).then((e) => {
			f.successMsg && d.success(f.successMsg), h && h(), _ && l.publish(_, {}), f.onSaveSuccess && f.onSaveSuccess(e), p && p();
		}).catch((e) => {
			f.onSaveFailure && f.onSaveFailure(e), e.response && e.response.status === 500 && d.error("Something went wrong Please try again later.. ");
		}) : d.error("You do not have permission to perform this action");
	}, C = (e) => {
		e.ctrlKey && e.key === "s" && (e.preventDefault(), v && !f.saveDisabled && S());
	}, w = g || "lg", T = !(v && x) || !!f.saveDisabled;
	return /* @__PURE__ */ i(c, {
		opened: m,
		onClose: p,
		title: e(f.title, "edit"),
		zIndex: 999,
		centered: !0,
		size: w,
		closeOnClickOutside: !1,
		trapFocus: !1,
		children: [
			f.headerContent,
			/* @__PURE__ */ r(u, {
				ref: b,
				onValidChange: y,
				id: f.id,
				...f.options,
				onQueryData: f.onQueryData,
				errorVariant: f.errorVariant,
				children: /* @__PURE__ */ r("div", {
					onKeyDown: C,
					children: f.children
				})
			}),
			/* @__PURE__ */ i("div", {
				className: "py-drawer-form-btn-container",
				children: [
					f.customBtn,
					/* @__PURE__ */ r(s, {
						onClick: p,
						leftSection: /* @__PURE__ */ r(t, { className: "py-button-icon" }),
						className: "py-cancel-filled-button",
						children: "Cancel"
					}),
					/* @__PURE__ */ i(s, {
						className: T ? "py-disabled-button" : "py-filled-button",
						disabled: T,
						onClick: S,
						leftSection: /* @__PURE__ */ r(n, { className: "py-button-icon" }),
						children: [/* @__PURE__ */ r("u", { children: "S" }), "ave"]
					})
				]
			})
		]
	});
};
//#endregion
export { f as DialogEditForm };
