import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import r from "react-dom/client";
import { forwardRef as i, useImperativeHandle as a, useRef as o, useState as s } from "react";
import { Button as c, Modal as l } from "@mantine/core";
//#region src/palmyra/template/widgets/AlertDialog.tsx
var u = i(function(r, i) {
	let { buttonText: u = "OK" } = r, [d, f] = s(!r.hidden), p = i || o(null);
	a(p, () => ({
		hide: () => f(!1),
		show: () => f(!0)
	}), []);
	let m = () => {
		r.onClose && r.onClose(), f(!1);
	};
	return /* @__PURE__ */ t(e, { children: d && /* @__PURE__ */ n(l, {
		className: "py-alert-dialog",
		opened: d,
		onClose: m,
		title: r.title,
		children: [/* @__PURE__ */ t("div", {
			className: "py-alert-dialog-content",
			children: r.content
		}), /* @__PURE__ */ t("div", {
			className: "py-alert-dialog-action",
			children: /* @__PURE__ */ t(c, {
				onClick: m,
				className: "py-alert-dialog-button py-alert-dialog-button-ok",
				children: u
			})
		})]
	}) });
}), d = (e, n) => {
	let i = n || u, a = r.createRoot(document.getElementById("PalmyraDialogRoot")), o = () => {
		a.unmount(), e.onClose && e.onClose();
	};
	a.render(/* @__PURE__ */ t(i, {
		...e,
		onClose: o
	}));
}, f = () => /* @__PURE__ */ t("div", { id: "PalmyraDialogRoot" });
//#endregion
export { u as AlertDialog, f as PyDialogRoot, d as showDialog };
