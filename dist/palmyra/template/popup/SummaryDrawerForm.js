import { getTitle as e } from "../util/TitleUtil.js";
import { n as t } from "../../../chunks/io.js";
import { t as n } from "../../../chunks/md.js";
import { useSaveForm as r } from "../hooks/useSaveForm.js";
import { EditForm as i } from "./EditForm.js";
import { NewForm as a } from "./NewForm.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { forwardRef as l, useImperativeHandle as u, useRef as d, useState as f } from "react";
import { Button as p, Drawer as m } from "@mantine/core";
//#region src/palmyra/template/popup/SummaryDrawerForm.tsx
var h = l((l, h) => {
	let g = l.idKey || "id", _ = l.dialogWidth || l.width, v = l.dialogHeight || l.height, y = l.dialogMinWidth || l.minWidth, b = l.size || _ || "600px", [x, S] = f(void 0), C = d(0), w = l.gridRef, T = h || d(null);
	u(T, () => ({ setData: S }), [w]);
	let E = () => {
		S(void 0);
	}, D = (e) => {
		S(void 0), O(), l.onSaveSuccess?.(e);
	}, O = () => {
		C.current += 1, w.current.refresh();
	}, k = (e) => (E(), !1), { doCancel: A, doSaveClose: j, doSaveNew: M, handleKeyPress: N, setValid: P, isValid: F, formRef: I } = r({
		onCancel: E,
		onComplete: D,
		onFailure: (e) => {
			l.onSaveFailure?.(e);
		},
		onSave: (e) => {
			l.onSaveSuccess?.(e);
		}
	}), L = x != null, R = l.EditFormlet, z = l.NewFormlet, B = x?.[g] ? e(l.title, "edit") : e(l.title, "new"), V = l.customDataSection?.new || "", H = l.customDataSection?.edit || "";
	return /* @__PURE__ */ s(m, {
		position: "right",
		opened: L,
		onClose: E,
		title: B,
		size: b,
		styles: {
			content: y ? { minWidth: y } : void 0,
			body: v ? {
				height: v,
				overflow: "auto"
			} : void 0
		},
		children: /* @__PURE__ */ c("div", {
			className: "py-drawer-content-container",
			children: [x?.[g] ? /* @__PURE__ */ s(i, {
				setValid: P,
				formRef: I,
				onQueryFailure: k,
				handleKeyPress: N,
				options: l.options,
				customDataSection: H,
				errorVariant: l.errorVariant,
				...l.options,
				id: x?.[g],
				FORMLET: R
			}) : /* @__PURE__ */ s(a, {
				setValid: P,
				formRef: I,
				customDataSection: V,
				handleKeyPress: N,
				options: l.options,
				errorVariant: l.errorVariant,
				...l.options,
				initialData: x,
				FORMLET: z
			}), /* @__PURE__ */ c("div", {
				className: "py-drawer-form-btn-container",
				children: [/* @__PURE__ */ s("div", { children: /* @__PURE__ */ s(p, {
					className: "py-cancel-filled-button",
					onClick: A,
					tabIndex: -1,
					leftSection: /* @__PURE__ */ s(t, { className: "py-button-icon" }),
					children: "Cancel"
				}) }), !x?.[g] && l.enableSaveVariants ? /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", { children: /* @__PURE__ */ c(p, {
					disabled: !F,
					className: F ? "py-filled-button" : "py-disabled-button",
					onClick: M,
					leftSection: /* @__PURE__ */ s(n, { className: "py-button-icon" }),
					children: [/* @__PURE__ */ s("u", { children: "S" }), "ave & New"]
				}) }), /* @__PURE__ */ s("div", { children: /* @__PURE__ */ c(p, {
					disabled: !F,
					className: F ? "py-filled-button" : "py-disabled-button",
					onClick: j,
					leftSection: /* @__PURE__ */ s(n, { className: "py-button-icon" }),
					children: [/* @__PURE__ */ s("u", { children: "S" }), "ave & Close"]
				}) })] }) : /* @__PURE__ */ s("div", { children: /* @__PURE__ */ c(p, {
					disabled: !F,
					className: F ? "py-filled-button" : "py-disabled-button",
					onClick: j,
					leftSection: /* @__PURE__ */ s(n, { className: "py-button-icon" }),
					children: [/* @__PURE__ */ s("u", { children: "S" }), "ave"]
				}) })]
			})]
		})
	});
});
//#endregion
export { h as SummaryDrawerForm };
