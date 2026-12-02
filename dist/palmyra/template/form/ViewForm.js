import { jsxs as i, jsx as e } from "react/jsx-runtime";
import { useRef as h } from "react";
import { useNavigate as C } from "react-router-dom";
import { PalmyraViewForm as y } from "@palmyralabs/rt-forms";
import { Button as c } from "@mantine/core";
import { a as B } from "../../../chunks/index2.js";
import { G as b } from "../../../chunks/iconBase.js";
import { getTitle as N } from "../util/TitleUtil.js";
function w(t) {
  return b({ attr: { viewBox: "0 0 24 24", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M9.24264 18.9967H21V20.9967H3V16.754L12.8995 6.85453L17.1421 11.0972L9.24264 18.9967ZM14.3137 5.44032L16.435 3.319C16.8256 2.92848 17.4587 2.92848 17.8492 3.319L20.6777 6.14743C21.0682 6.53795 21.0682 7.17112 20.6777 7.56164L18.5563 9.68296L14.3137 5.44032Z" }, child: [] }] })(t);
}
function V(t) {
  const l = t.id, n = t.pageName, o = C(), r = t.formRef ? t.formRef : h(null), d = t.showEditButton !== !1, m = t.showBackButton !== !1, f = t.aclCode && t.aclCheck ? t.aclCheck(t.aclCode) : !0, a = !!t.isEnableEdit || !f, s = () => o("../" + n + "/edit/" + t.id), u = () => o("../" + n);
  return /* @__PURE__ */ i("div", { className: "py-form-container", children: [
    /* @__PURE__ */ i("div", { className: "py-form-header-container", children: [
      /* @__PURE__ */ e("div", { children: t.leftContent ? t.leftContent : N(t.title, "view") }),
      /* @__PURE__ */ i("div", { className: "py-form-header-button-container", children: [
        t.customBtn,
        m && /* @__PURE__ */ e(
          c,
          {
            onClick: u,
            className: "py-filled-button",
            leftSection: /* @__PURE__ */ e(B, { className: "py-button-icon" }),
            children: "Back"
          }
        ),
        d && /* @__PURE__ */ e(
          c,
          {
            disabled: a,
            className: a ? "py-disabled-button" : "py-filled-button",
            onClick: s,
            leftSection: /* @__PURE__ */ e(w, { className: "py-button-icon" }),
            children: "Edit"
          }
        )
      ] })
    ] }),
    t.headerContent,
    /* @__PURE__ */ e(y, { id: l, ...t.options, onQueryData: t.onQueryData, ref: r, children: t.children })
  ] });
}
export {
  V as ViewForm
};
