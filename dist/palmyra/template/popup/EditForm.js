import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { useContext as n } from "react";
import { PalmyraEditForm as r, StoreFactoryContext as i } from "@palmyralabs/rt-forms";
//#region src/palmyra/template/popup/EditForm.tsx
function a(a) {
	let o = n(i), s = a.id, { handleKeyPress: c, setValid: l, formRef: u } = a, d = a.FORMLET;
	return /* @__PURE__ */ t("form", {
		onKeyDown: c,
		children: [a.customDataSection, /* @__PURE__ */ e(r, {
			onValidChange: l,
			ref: u,
			storeFactory: o,
			...a.options,
			id: s,
			errorVariant: a.errorVariant,
			onQueryFailure: a.onQueryFailure,
			children: /* @__PURE__ */ e(d, {})
		})]
	});
}
//#endregion
export { a as EditForm };
