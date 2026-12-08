//#region src/palmyra/template/util/handlekeyPress.ts
var e = (e, t, n = { ctrl: !0 }) => (r) => {
	let i = !!n.ctrl == !!r.ctrlKey, a = !!n.alt == !!r.altKey, o = !!n.shift == !!r.shiftKey, s = !!n.meta == !!r.metaKey;
	i && a && o && s && r.key.toLowerCase() === t.toLowerCase() && (r.preventDefault(), e());
};
//#endregion
export { e as handlekeyPress };
