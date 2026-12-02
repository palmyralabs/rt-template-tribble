import { jsx as n, jsxs as c } from "react/jsx-runtime";
import { useState as C, useRef as N } from "react";
import { useNavigate as R } from "react-router-dom";
import { toast as o } from "react-toastify";
import { PalmyraEditForm as k } from "@palmyralabs/rt-forms";
import { Button as u } from "@mantine/core";
import { F } from "../../../chunks/index.js";
import { I as w } from "../../../chunks/index2.js";
import { getTitle as q } from "../util/TitleUtil.js";
function I(e) {
  const f = R(), [r, h] = C(!1), i = e.formRef ? e.formRef : N(null), v = e.id, D = e.pageName, s = e.aclCode && e.aclCheck ? e.aclCheck(e.aclCode) : !0, y = () => {
    o.error("Something went wrong Please try again later.. ");
  }, g = (t, a) => {
    const d = { ...t?.current?.getData() || {}, ...a || {} };
    return t.current?.setData(d), d;
  }, l = () => {
    if (!s) {
      o.error("You do not have permission to perform this action");
      return;
    }
    e.customRequestData && g(i, e.customRequestData), (e.saveOverride ? e.saveOverride(i.current?.getData()) : i.current.saveData()).then((a) => {
      a && (e.successMsg && o.success(e.successMsg), e.onSaveSuccess && e.onSaveSuccess(a), f("../" + D));
    }).catch((a) => {
      e.onSaveFailure && e.onSaveFailure(a), a.response && a.response.status === 500 && y();
    });
  }, b = (t) => (e.onDataRefresh && e.onDataRefresh(t), e.onQueryData ? e.onQueryData(t) : t), S = (t) => {
    t.ctrlKey && t.key === "s" && (t.preventDefault(), r && !e.saveDisabled && l());
  }, m = !(r && s) || !!e.saveDisabled;
  return /* @__PURE__ */ n("div", { className: "py-form-container", children: /* @__PURE__ */ c("form", { onKeyDown: S, children: [
    /* @__PURE__ */ c("div", { className: "py-form-header-container", children: [
      /* @__PURE__ */ n("div", { children: q(e.title, "edit") }),
      /* @__PURE__ */ c("div", { className: "py-form-header-button-container", children: [
        e.customBtn,
        /* @__PURE__ */ n(
          u,
          {
            className: "py-cancel-filled-button",
            onClick: () => window.history.back(),
            leftSection: /* @__PURE__ */ n(w, { className: "py-button-icon" }),
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ c(
          u,
          {
            disabled: m,
            className: m ? "py-disabled-button" : "py-filled-button",
            onClick: l,
            leftSection: /* @__PURE__ */ n(F, { className: "py-button-icon" }),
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
      k,
      {
        mode: "edit",
        id: v,
        ...e.options,
        onQueryData: b,
        onValidChange: h,
        ref: i,
        children: e.children
      }
    )
  ] }) });
}
export {
  I as EditForm
};
