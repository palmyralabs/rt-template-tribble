import { topic as e } from "@palmyralabs/ts-utils";
//#region src/palmyra/template/util/errorToast.ts
var t = "palmyra/api-error", n = (e) => e ? typeof e == "string" ? e : e.body?.message ? String(e.body.message) : e.message && typeof e.message == "string" ? e.message : e.status ? `Request failed (HTTP ${e.status})` : "Request failed" : "Unknown error", r = (r = {}) => {
	let { notify: i, publishTopic: a = !0, ignoreStatuses: o = [], dedupeMs: s = 3e3, formatMessage: c = n } = r, l = /* @__PURE__ */ new Map();
	return (n) => (n) => {
		let r = n?.status ?? n?.response?.status;
		if (r != null && o.includes(r)) return !1;
		let u = c(n), d = Date.now(), f = `${r ?? "-"}::${u}`, p = l.get(f);
		if (p && d - p < s) return !1;
		l.set(f, d);
		let m = {
			status: r,
			message: u,
			raw: n
		};
		try {
			i?.(m);
		} catch {}
		if (a) try {
			e.publish(t, m);
		} catch {}
		return !1;
	};
};
//#endregion
export { t as API_ERROR_TOPIC, r as createErrorHandlerFactory };
