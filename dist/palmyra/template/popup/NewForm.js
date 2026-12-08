import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { useContext as n } from "react";
import { PalmyraNewForm as r, StoreFactoryContext as i } from "@palmyralabs/rt-forms";
//#region src/palmyra/template/popup/NewForm.tsx
function a(a) {
	let o = n(i), { handleKeyPress: s, setValid: c, formRef: l } = a, u = a.initialData || {}, d = a.FORMLET;
	return /* @__PURE__ */ t("form", {
		onKeyDown: s,
		children: [a.customDataSection, /* @__PURE__ */ e(r, {
			onValidChange: c,
			ref: l,
			storeFactory: o,
			...a.options,
			errorVariant: a.errorVariant,
			initialData: u,
			children: /* @__PURE__ */ e(d, {})
		})]
	});
}
//#endregion
export { a as NewForm };
