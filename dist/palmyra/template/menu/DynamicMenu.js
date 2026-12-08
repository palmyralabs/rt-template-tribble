import { jsx as e } from "react/jsx-runtime";
import { AsyncTreeMenu as t, SimpleIconProvider as n } from "@palmyralabs/rt-forms";
import '../../../assets/DynamicMenu.css';//#region src/palmyra/template/menu/DynamicMenu.tsx
var r = (r) => {
	let { treeStore: i, iconProvider: a } = r;
	return /* @__PURE__ */ e("div", {
		style: { width: "100%" },
		children: /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(t, {
			store: i,
			iconProvider: a || n
		}) })
	});
};
//#endregion
export { r as default };
