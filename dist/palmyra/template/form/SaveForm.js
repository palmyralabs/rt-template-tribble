import { getTitle as e } from "../util/TitleUtil.js";
import { n as t } from "../../../chunks/io.js";
import { t as n } from "../../../chunks/fa.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useRef as a, useState as o } from "react";
import { Button as s } from "@mantine/core";
import { useNavigate as c } from "react-router-dom";
import { PalmyraEditForm as l } from "@palmyralabs/rt-forms";
import { toast as u } from "react-toastify";
//#region src/palmyra/template/form/SaveForm.tsx
function d(d) {
	let f = c(), [p, m] = o(!1), h = a(null), g = d.id, _ = d.pageName, v = (e) => (d.onDataRefresh && d.onDataRefresh(e), e), y = () => {
		u.error("Something went wrong Please try again later.. ");
	}, b = () => {
		h.current.saveData().then((e) => {
			f("../" + _);
		}).catch((e) => {
			e.response && e.response.status === 500 && y();
		});
	};
	return /* @__PURE__ */ r("div", {
		className: "py-form-container",
		children: /* @__PURE__ */ i("form", {
			onKeyDown: (e) => {
				e.ctrlKey && e.key === "s" && (e.preventDefault(), p && b());
			},
			children: [
				/* @__PURE__ */ r("div", {
					className: "py-form-header-container",
					children: /* @__PURE__ */ r("div", { children: e(d.title, "edit") })
				}),
				/* @__PURE__ */ r(l, {
					mode: "save",
					id: g,
					...d.options,
					onQueryData: v,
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
						disabled: !p,
						className: p ? "py-filled-button" : "py-disabled-button",
						onClick: b,
						leftSection: /* @__PURE__ */ r(n, { className: "py-button-icon" }),
						children: [/* @__PURE__ */ r("u", { children: "S" }), "ave"]
					})]
				})
			]
		})
	});
}
//#endregion
export { d as SaveForm };
