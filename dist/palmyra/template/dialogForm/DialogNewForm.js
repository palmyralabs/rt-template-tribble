import { getTitle as e } from "../util/TitleUtil.js";
import { n as t } from "../../../chunks/io.js";
import { t as n } from "../../../chunks/fa.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useRef as a, useState as o } from "react";
import { Button as s, Modal as c } from "@mantine/core";
import { topic as l } from "@palmyralabs/ts-utils";
import { PalmyraNewForm as u } from "@palmyralabs/rt-forms";
import { toast as d } from "react-toastify";
//#region src/palmyra/template/dialogForm/DialogNewForm.tsx
var f = (f) => {
	let { onClose: p, open: m, onRefresh: h, size: g, refreshTopic: _ } = f, [v, y] = o(!1), b = f.formRef ? f.formRef : a(null), x = !f.aclCode || !f.aclCheck || f.aclCheck(f.aclCode), S = (e, t) => {
		let n = {
			...e?.current?.getData() || {},
			...t || {}
		};
		return e.current?.setData(n), n;
	}, C = () => {
		x ? (f.customRequestData && S(b, f.customRequestData), (f.saveOverride ? f.saveOverride(b.current?.getData()) : b.current.saveData()).then(async (e) => {
			f.successMsg && d.success(f.successMsg), h && h(), _ && l.publish(_, {}), f.onSaveSuccess && await f.onSaveSuccess(e), p && p();
		}).catch((e) => {
			f.onSaveFailure && f.onSaveFailure(e), e.response && e.response.status === 500 && d.error("Something went wrong Please try again later.. ");
		})) : d.error("You do not have permission to perform this action");
	}, w = (e) => {
		e.ctrlKey && e.key === "s" && (e.preventDefault(), v && !f.saveDisabled && C());
	}, T = g || "lg", E = !(v && x) || !!f.saveDisabled;
	return /* @__PURE__ */ i(c, {
		opened: m,
		onClose: p,
		title: e(f.title, "new"),
		zIndex: 999,
		centered: !0,
		size: T,
		closeOnClickOutside: !1,
		trapFocus: !1,
		children: [
			f.headerContent,
			/* @__PURE__ */ r(u, {
				onValidChange: y,
				...f.options,
				onQueryData: f.onQueryData,
				errorVariant: f.errorVariant,
				ref: b,
				children: /* @__PURE__ */ r("div", {
					onKeyDown: w,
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
						className: E ? "py-disabled-button" : "py-filled-button",
						disabled: E,
						onClick: C,
						leftSection: /* @__PURE__ */ r(n, { className: "py-button-icon" }),
						children: [/* @__PURE__ */ r("u", { children: "S" }), "ave"]
					})
				]
			})
		]
	});
};
//#endregion
export { f as DialogNewForm };
