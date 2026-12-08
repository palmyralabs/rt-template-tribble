//#region src/palmyra/template/util/TitleUtil.ts
var e = (e, t) => {
	if (e) return typeof e == "string" ? e : t ? e[t] : e.grid || e.view || e.edit || e.new;
};
//#endregion
export { e as getTitle };
