import { useRef as e, useState as t } from "react";
//#region src/palmyra/template/hooks/useSaveForm.tsx
var n = (n, r) => {
	let i = r || e(null), [a, o] = t(!1), s = () => {
		a && i.current.saveData().then((e) => {
			n.onComplete(e);
		}).catch(l);
	}, c = () => {
		a && i.current.saveData().then((e) => {
			n.onSave(e), i.current.setData({});
		}).catch(l);
	}, l = (e) => {
		n.onFailure(e);
	};
	return {
		doCancel: () => {
			n.onCancel();
		},
		doSaveNew: c,
		doSaveClose: s,
		handleKeyPress: (e) => {
			e.ctrlKey && e.key === "s" && (e.preventDefault(), s());
		},
		setValid: o,
		isValid: a,
		formRef: i
	};
};
//#endregion
export { n as useSaveForm };
