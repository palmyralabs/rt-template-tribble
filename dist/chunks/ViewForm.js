import { getTitle as e } from "../palmyra/template/util/TitleUtil.js";
import { t } from "./iconBase.js";
import { t as n } from "./io.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useRef as a } from "react";
import { Button as o } from "@mantine/core";
import { useNavigate as s } from "react-router-dom";
import { PalmyraViewForm as c } from "@palmyralabs/rt-forms";
//#region node_modules/react-icons/ri/index.mjs
function l(e) {
	return t({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "currentColor"
		},
		child: [{
			tag: "path",
			attr: { d: "M9.24264 18.9967H21V20.9967H3V16.754L12.8995 6.85453L17.1421 11.0972L9.24264 18.9967ZM14.3137 5.44032L16.435 3.319C16.8256 2.92848 17.4587 2.92848 17.8492 3.319L20.6777 6.14743C21.0682 6.53795 21.0682 7.17112 20.6777 7.56164L18.5563 9.68296L14.3137 5.44032Z" },
			child: []
		}]
	})(e);
}
//#endregion
//#region src/palmyra/template/form/ViewForm.tsx
function u(t) {
	let u = t.id, d = t.pageName, f = s(), p = t.formRef ? t.formRef : a(null), m = t.showEditButton !== !1, h = t.showBackButton !== !1, g = !t.aclCode || !t.aclCheck || t.aclCheck(t.aclCode), _ = !!t.isEnableEdit || !g;
	return /* @__PURE__ */ i("div", {
		className: "py-form-container",
		children: [
			/* @__PURE__ */ i("div", {
				className: "py-form-header-container",
				children: [/* @__PURE__ */ r("div", { children: t.leftContent ? t.leftContent : e(t.title, "view") }), /* @__PURE__ */ i("div", {
					className: "py-form-header-button-container",
					children: [
						t.customBtn,
						h && /* @__PURE__ */ r(o, {
							onClick: () => f("../" + d),
							className: "py-filled-button",
							leftSection: /* @__PURE__ */ r(n, { className: "py-button-icon" }),
							children: "Back"
						}),
						m && /* @__PURE__ */ r(o, {
							disabled: _,
							className: _ ? "py-disabled-button" : "py-filled-button",
							onClick: () => f("../" + d + "/edit/" + t.id),
							leftSection: /* @__PURE__ */ r(l, { className: "py-button-icon" }),
							children: "Edit"
						})
					]
				})]
			}),
			t.headerContent,
			/* @__PURE__ */ r(c, {
				id: u,
				...t.options,
				onQueryData: t.onQueryData,
				errorVariant: t.errorVariant,
				ref: p,
				children: t.children
			})
		]
	});
}
//#endregion
export { u as t };
