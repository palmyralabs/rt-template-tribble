import { jsx as n, jsxs as s } from "react/jsx-runtime";
import { useState as w, useRef as C } from "react";
import { useNavigate as k } from "react-router-dom";
import { toast as r } from "react-toastify";
import { PalmyraNewForm as F } from "@palmyralabs/rt-forms";
import { Button as f } from "@mantine/core";
import { I as R } from "../../../chunks/index2.js";
import { F as x } from "../../../chunks/index.js";
import { getTitle as T } from "../util/TitleUtil.js";
function O(e) {
  const h = k(), [o, v] = w(!1), i = e.formRef ? e.formRef : C(null), D = e.initialData || {}, y = e.pageName, c = e.errorText, l = e.aclCode && e.aclCheck ? e.aclCheck(e.aclCode) : !0, g = () => {
    r.error("Something went wrong Please try again later.. ");
  }, b = () => {
    c ? r.error(c) : r.error("Data Already Exit");
  }, N = (a, t) => {
    const d = { ...a?.current?.getData() || {}, ...t || {} };
    return a.current?.setData(d), d;
  }, m = () => {
    if (!l) {
      r.error("You do not have permission to perform this action");
      return;
    }
    e.customRequestData && N(i, e.customRequestData), (e.saveOverride ? e.saveOverride(i.current?.getData()) : i.current.saveData()).then(async (t) => {
      if (t)
        return e.successMsg && r.success(e.successMsg), e.onSaveSuccess && await e.onSaveSuccess(t), h("../" + y);
    }).catch((t) => {
      e.onSaveFailure && e.onSaveFailure(t), t.response && t.response.status === 400 ? b() : t.response && t.response.status === 500 && g();
    });
  }, S = (a) => {
    a.ctrlKey && a.key === "s" && (a.preventDefault(), o && !e.saveDisabled && m());
  }, u = !(o && l) || !!e.saveDisabled;
  return /* @__PURE__ */ n("div", { className: "py-form-container", children: /* @__PURE__ */ s("form", { onKeyDown: S, children: [
    /* @__PURE__ */ s("div", { className: "py-form-header-container", children: [
      /* @__PURE__ */ n("div", { children: T(e.title, "new") }),
      /* @__PURE__ */ s("div", { className: "py-form-header-button-container", children: [
        e.customBtn,
        /* @__PURE__ */ n(
          f,
          {
            className: "py-cancel-filled-button",
            onClick: () => window.history.back(),
            leftSection: /* @__PURE__ */ n(R, { className: "py-button-icon" }),
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ s(
          f,
          {
            disabled: u,
            className: u ? "py-disabled-button" : "py-filled-button",
            onClick: m,
            leftSection: /* @__PURE__ */ n(x, { className: "py-button-icon" }),
            children: [
              /* @__PURE__ */ n("u", { children: "S" }),
              "ave"
            ]
          }
        )
      ] })
    ] }),
    e.headerContent,
    /* @__PURE__ */ n(
      F,
      {
        onValidChange: v,
        ...e.options,
        ref: i,
        initialData: D,
        children: e.children
      }
    )
  ] }) });
}
export {
  O as NewForm
};
