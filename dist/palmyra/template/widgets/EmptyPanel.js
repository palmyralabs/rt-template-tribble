import { r as e } from "../../../chunks/fi.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import '../../../assets/EmptyPanel.css';//#region src/palmyra/template/widgets/EmptyPanel.tsx
var r = (r) => {
	let { icon: i, title: a, message: o, description: s, action: c, className: l } = r, u = a || o || "No records found";
	return /* @__PURE__ */ n("div", {
		className: `py-empty-panel ${l || ""}`,
		children: [
			/* @__PURE__ */ t("div", {
				className: "py-empty-panel-icon",
				children: i || /* @__PURE__ */ t(e, { size: 28 })
			}),
			u && /* @__PURE__ */ t("div", {
				className: "py-empty-panel-title",
				children: u
			}),
			s && /* @__PURE__ */ t("div", {
				className: "py-empty-panel-desc",
				children: s
			}),
			c && /* @__PURE__ */ t("div", {
				className: "py-empty-panel-action",
				children: c
			})
		]
	});
};
//#endregion
export { r as EmptyPanel };
