import { getTitle as e } from "../util/TitleUtil.js";
import { n as t } from "../../../chunks/io.js";
import { t as n } from "../../../chunks/md.js";
import { useSaveForm as r } from "../hooks/useSaveForm.js";
import { EditForm as i } from "./EditForm.js";
import { NewForm as a } from "./NewForm.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { forwardRef as l, useImperativeHandle as u, useRef as d, useState as f } from "react";
import { Button as p, Modal as m } from "@mantine/core";
import { useDisclosure as h } from "@mantine/hooks";
//#region src/palmyra/template/popup/SummaryDialogForm.tsx
var g = l((l, g) => {
	let [_, { open: v, close: y }] = h(!1), b = l.idKey || "id", x = l.dialogWidth || l.width, S = l.dialogHeight || l.height, C = l.dialogMinWidth || l.minWidth, w = l.size || x, [T, E] = f(void 0), D = d(0), O = l.gridRef, k = g || d(null);
	u(k, () => ({ setData: E }), [O]);
	let A = () => {
		E(void 0), y();
	}, j = (e) => {
		E(void 0), M(), y(), l.onSaveSuccess?.(e);
	}, M = () => {
		D.current += 1, O.current.refresh();
	}, N = (e) => {
		l.onSaveFailure?.(e);
	}, P = (e) => {
		l.onSaveSuccess?.(e);
	}, F = (e) => (A(), !1);
	T !== void 0 && !_ && v();
	let { doCancel: I, doSaveClose: L, doSaveNew: R, handleKeyPress: z, setValid: B, isValid: V, formRef: H } = r({
		onCancel: A,
		onComplete: j,
		onFailure: N,
		onSave: P
	}), U = l.EditFormlet, W = l.NewFormlet, G = T?.[b] ? e(l.title, "edit") : e(l.title, "new"), K = l.customDataSection?.new || "", q = l.customDataSection?.edit || "";
	return /* @__PURE__ */ s(o, { children: /* @__PURE__ */ c(m, {
		opened: _,
		onClose: I,
		onKeyDown: z,
		title: G,
		centered: !0,
		size: w,
		styles: {
			content: C ? { minWidth: C } : void 0,
			body: S ? {
				height: S,
				overflow: "auto"
			} : void 0
		},
		children: [T?.[b] ? /* @__PURE__ */ s(i, {
			setValid: B,
			formRef: H,
			onQueryFailure: F,
			handleKeyPress: z,
			options: l.options,
			customDataSection: q,
			errorVariant: l.errorVariant,
			...l.options,
			id: T?.[b],
			FORMLET: U
		}) : /* @__PURE__ */ s(a, {
			setValid: B,
			formRef: H,
			customDataSection: K,
			handleKeyPress: z,
			options: l.options,
			errorVariant: l.errorVariant,
			...l.options,
			initialData: T,
			FORMLET: W
		}), /* @__PURE__ */ c("div", {
			className: "py-drawer-form-btn-container",
			children: [/* @__PURE__ */ s(p, {
				className: "py-cancel-filled-button",
				onClick: I,
				tabIndex: -1,
				leftSection: /* @__PURE__ */ s(t, { className: "py-button-icon" }),
				children: "Cancel"
			}), !T?.[b] && l.enableSaveVariants ? /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("div", { children: /* @__PURE__ */ c(p, {
				disabled: !V,
				className: V ? "py-filled-button" : "py-disabled-button",
				onClick: R,
				leftSection: /* @__PURE__ */ s(n, { className: "py-button-icon" }),
				children: [/* @__PURE__ */ s("u", { children: "S" }), "ave & New"]
			}) }), /* @__PURE__ */ s("div", { children: /* @__PURE__ */ c(p, {
				disabled: !V,
				className: V ? "py-filled-button" : "py-disabled-button",
				onClick: L,
				leftSection: /* @__PURE__ */ s(n, { className: "py-button-icon" }),
				children: [/* @__PURE__ */ s("u", { children: "S" }), "ave & Close"]
			}) })] }) : /* @__PURE__ */ s("div", { children: /* @__PURE__ */ c(p, {
				disabled: !V,
				className: V ? "py-filled-button" : "py-disabled-button",
				onClick: L,
				leftSection: /* @__PURE__ */ s(n, { className: "py-button-icon" }),
				children: [/* @__PURE__ */ s("u", { children: "S" }), "ave"]
			}) })]
		})]
	}) });
});
//#endregion
export { g as SummaryDialogForm };
