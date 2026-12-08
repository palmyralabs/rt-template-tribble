import { i as e, r as t, t as n } from "../../../chunks/fi.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useContext as a } from "react";
import { Modal as o } from "@mantine/core";
import { StoreFactoryContext as s } from "@palmyralabs/rt-forms";
import { toast as c } from "react-toastify";
import '../../../assets/DeleteConfirmDialog.css';//#region src/palmyra/template/dialog/DeleteConfirmDialog.tsx
function l(l) {
	let { isOpen: u, onClose: d, contentData: f, onDelete: p, id: m, endPoint: h, label: g, aclCode: _, className: v } = l, y = a(s), b = !_ || !l.aclCheck || l.aclCheck(_), x = !b;
	return /* @__PURE__ */ i(o, {
		opened: u,
		onClose: d,
		onKeyDown: (e) => {
			e.keyCode === 27 && d();
		},
		className: v || "",
		centered: !0,
		zIndex: 999,
		withCloseButton: !1,
		padding: 0,
		radius: "lg",
		size: 420,
		children: [
			/* @__PURE__ */ i("div", {
				className: "py-del-dialog-header",
				children: [
					/* @__PURE__ */ r("div", {
						className: "py-del-dialog-icon",
						children: /* @__PURE__ */ r(t, {})
					}),
					/* @__PURE__ */ i("div", {
						className: "py-del-dialog-heading",
						children: [/* @__PURE__ */ i("p", {
							className: "py-del-dialog-title",
							children: ["Delete ", g]
						}), /* @__PURE__ */ r("p", {
							className: "py-del-dialog-sub",
							children: "This action cannot be undone"
						})]
					}),
					/* @__PURE__ */ r("button", {
						className: "py-del-dialog-close",
						onClick: d,
						children: /* @__PURE__ */ r(e, {})
					})
				]
			}),
			/* @__PURE__ */ i("div", {
				className: "py-del-dialog-body",
				children: [/* @__PURE__ */ i("div", {
					className: "py-del-dialog-warning",
					children: [/* @__PURE__ */ r(n, { className: "py-del-dialog-warning-icon" }), /* @__PURE__ */ i("p", { children: [
						"Are you sure you want to permanently delete this",
						" ",
						/* @__PURE__ */ r("span", {
							className: "py-del-dialog-strong",
							children: g
						}),
						"? All associated data will be removed."
					] })]
				}), f?.length > 0 && /* @__PURE__ */ i("div", {
					className: "py-del-dialog-records",
					children: [/* @__PURE__ */ r("div", {
						className: "py-del-dialog-records-head",
						children: "Record Details"
					}), /* @__PURE__ */ r("div", {
						className: "py-del-dialog-records-body",
						children: f.map((e, t) => /* @__PURE__ */ i("div", {
							className: "py-del-dialog-record",
							children: [/* @__PURE__ */ r("span", {
								className: "py-del-dialog-record-label",
								children: e.label
							}), /* @__PURE__ */ r("span", {
								className: "py-del-dialog-record-value",
								children: e.value ?? "—"
							})]
						}, t))
					})]
				})]
			}),
			/* @__PURE__ */ i("div", {
				className: "py-del-dialog-footer",
				children: [/* @__PURE__ */ r("button", {
					className: "py-del-dialog-cancel",
					onClick: d,
					children: "Cancel"
				}), /* @__PURE__ */ i("button", {
					className: "py-del-dialog-delete",
					onClick: () => {
						b ? y.getFormStore({}, h, m).remove({}).then((e) => {
							g && c.success(`${g} deleted successfully`), p(), d();
						}).catch((e) => {
							c.error(e?.response?.data?.errorMessage || "Delete failed");
						}) : c.error("You do not have permission to perform this action");
					},
					disabled: x,
					children: [/* @__PURE__ */ r(t, {}), "Delete"]
				})]
			})
		]
	});
}
//#endregion
export { l as DeleteConfirmDialog };
