import { jsxs as e, Fragment as N, jsx as r } from "react/jsx-runtime";
import { c as C } from "../../../chunks/index3.js";
import '../../../assets/PageHeader.css';const b = {
  approved: "Approve",
  rejected: "Reject",
  forwarded: "Forward",
  "suggest changes": "Suggest Changes",
  submitted: "Submit"
}, u = (p) => p ? b[p.toLowerCase()] || p : "", k = ({
  breadcrumbs: p,
  title: t,
  subTitle: i,
  badge: n,
  status: g,
  topActions: h,
  statusInfo: a,
  statusExtra: s,
  workflowActions: d,
  workflowColorMap: m = {},
  workflowIconMap: o = {},
  testId: y
}) => {
  const v = a?.text || s || d && d.length > 0;
  return /* @__PURE__ */ e(N, { children: [
    /* @__PURE__ */ e("div", { className: "py-page-header", children: [
      /* @__PURE__ */ e("div", { className: "py-page-header-main", children: [
        p && p.length > 0 && /* @__PURE__ */ r("div", { className: "py-page-header-breadcrumbs", children: p.map((l, c) => /* @__PURE__ */ e("span", { className: "py-page-header-crumb-wrap", children: [
          c > 0 && /* @__PURE__ */ r(C, { size: 11 }),
          /* @__PURE__ */ r(
            "span",
            {
              onClick: l.onClick,
              className: l.onClick ? "py-page-header-crumb-link" : c === p.length - 1 ? "py-page-header-crumb-current" : "py-page-header-crumb",
              children: l.label
            }
          )
        ] }, c)) }),
        /* @__PURE__ */ e("div", { className: "py-page-header-title-row", "data-testid": y, children: [
          /* @__PURE__ */ r("h1", { className: "py-page-header-title", children: t }),
          n,
          g
        ] }),
        i && /* @__PURE__ */ r("p", { className: "py-page-header-subtitle", children: i })
      ] }),
      h && /* @__PURE__ */ r("div", { className: "py-page-header-actions", children: h })
    ] }),
    v && /* @__PURE__ */ e("div", { className: "py-page-header-statusbar", children: [
      /* @__PURE__ */ e("div", { className: "py-page-header-status-group", children: [
        a?.text && /* @__PURE__ */ e("div", { className: `py-page-header-status ${a.bgColor || ""}`, children: [
          a.icon,
          /* @__PURE__ */ e("div", { children: [
            /* @__PURE__ */ r("p", { className: `py-page-header-status-label ${a.color || ""}`, children: a.label ?? "Approval Status" }),
            /* @__PURE__ */ e("p", { className: "py-page-header-status-text", children: [
              a.text,
              a.suffix !== void 0 ? ` ${a.suffix}` : " for approval"
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: `py-page-header-status-dot ${a.dotColor || ""}` })
        ] }),
        s && /* @__PURE__ */ r("div", { className: `py-page-header-status-extra ${a?.text ? "py-page-header-status-extra-sep" : ""}`, children: s })
      ] }),
      d && d.length > 0 && /* @__PURE__ */ e("div", { className: "py-workflow-actions", children: [
        /* @__PURE__ */ r("span", { className: "py-workflow-actions-label", children: "Actions" }),
        /* @__PURE__ */ r("div", { className: "py-workflow-actions-divider" }),
        d.map((l) => /* @__PURE__ */ e(
          "button",
          {
            onClick: l.onClick,
            className: `py-workflow-action-btn ${m[l.name?.toLowerCase()] || ""}`,
            children: [
              o[l.name?.toLowerCase()],
              u(l.name)
            ]
          },
          l.id
        ))
      ] })
    ] })
  ] });
};
export {
  k as PageHeader
};
