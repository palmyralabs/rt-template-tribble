import { n as e } from "../../../chunks/fi.js";
import { Fragment as t, jsx as n, jsxs as r } from "react/jsx-runtime";
import '../../../assets/PageHeader.css';//#region src/palmyra/template/pageHeader/PageHeader.tsx
var i = {
	approved: "Approve",
	rejected: "Reject",
	forwarded: "Forward",
	"suggest changes": "Suggest Changes",
	submitted: "Submit"
}, a = (e) => e ? i[e.toLowerCase()] || e : "", o = ({ breadcrumbs: i, title: o, subTitle: s, badge: c, status: l, topActions: u, statusInfo: d, statusExtra: f, workflowActions: p, workflowColorMap: m = {}, workflowIconMap: h = {}, testId: g }) => {
	let _ = d?.text || f || p && p.length > 0;
	return /* @__PURE__ */ r(t, { children: [/* @__PURE__ */ r("div", {
		className: "py-page-header",
		children: [/* @__PURE__ */ r("div", {
			className: "py-page-header-main",
			children: [
				i && i.length > 0 && /* @__PURE__ */ n("div", {
					className: "py-page-header-breadcrumbs",
					children: i.map((t, a) => /* @__PURE__ */ r("span", {
						className: "py-page-header-crumb-wrap",
						children: [a > 0 && /* @__PURE__ */ n(e, { size: 11 }), /* @__PURE__ */ n("span", {
							onClick: t.onClick,
							className: t.onClick ? "py-page-header-crumb-link" : a === i.length - 1 ? "py-page-header-crumb-current" : "py-page-header-crumb",
							children: t.label
						})]
					}, a))
				}),
				/* @__PURE__ */ r("div", {
					className: "py-page-header-title-row",
					"data-testid": g,
					children: [
						/* @__PURE__ */ n("h1", {
							className: "py-page-header-title",
							children: o
						}),
						c,
						l
					]
				}),
				s && /* @__PURE__ */ n("p", {
					className: "py-page-header-subtitle",
					children: s
				})
			]
		}), u && /* @__PURE__ */ n("div", {
			className: "py-page-header-actions",
			children: u
		})]
	}), _ && /* @__PURE__ */ r("div", {
		className: "py-page-header-statusbar",
		children: [/* @__PURE__ */ r("div", {
			className: "py-page-header-status-group",
			children: [d?.text && /* @__PURE__ */ r("div", {
				className: `py-page-header-status ${d.bgColor || ""}`,
				children: [
					d.icon,
					/* @__PURE__ */ r("div", { children: [/* @__PURE__ */ n("p", {
						className: `py-page-header-status-label ${d.color || ""}`,
						children: d.label ?? "Approval Status"
					}), /* @__PURE__ */ r("p", {
						className: "py-page-header-status-text",
						children: [d.text, d.suffix === void 0 ? " for approval" : ` ${d.suffix}`]
					})] }),
					/* @__PURE__ */ n("div", { className: `py-page-header-status-dot ${d.dotColor || ""}` })
				]
			}), f && /* @__PURE__ */ n("div", {
				className: `py-page-header-status-extra ${d?.text ? "py-page-header-status-extra-sep" : ""}`,
				children: f
			})]
		}), p && p.length > 0 && /* @__PURE__ */ r("div", {
			className: "py-workflow-actions",
			children: [
				/* @__PURE__ */ n("span", {
					className: "py-workflow-actions-label",
					children: "Actions"
				}),
				/* @__PURE__ */ n("div", { className: "py-workflow-actions-divider" }),
				p.map((e) => /* @__PURE__ */ r("button", {
					onClick: e.onClick,
					className: `py-workflow-action-btn ${m[e.name?.toLowerCase()] || ""}`,
					children: [h[e.name?.toLowerCase()], a(e.name)]
				}, e.id))
			]
		})]
	})] });
};
//#endregion
export { o as PageHeader };
