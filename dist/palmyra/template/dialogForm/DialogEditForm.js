import { jsxs as c, jsx as t } from "react/jsx-runtime";
import { Modal as g, Button as h } from "@mantine/core";
import { PalmyraEditForm as D } from "@palmyralabs/rt-forms";
import { topic as k } from "@palmyralabs/ts-utils";
import { useState as F, useRef as N } from "react";
import { toast as s } from "react-toastify";
import { F as R } from "../../../chunks/index.js";
import { I as w } from "../../../chunks/index2.js";
import { getTitle as x } from "../util/TitleUtil.js";
const B = (e) => {
  const { onClose: a, open: v, onRefresh: l, size: y, refreshTopic: r } = e, [d, C] = F(!1), o = e.formRef ? e.formRef : N(null), f = e.aclCode && e.aclCheck ? e.aclCheck(e.aclCode) : !0, m = () => {
    if (!f) {
      s.error("You do not have permission to perform this action");
      return;
    }
    (e.saveOverride ? e.saveOverride(o.current?.getData()) : o.current.saveData()).then((i) => {
      e.successMsg && s.success(e.successMsg), l && l(), r && k.publish(r, {}), e.onSaveSuccess && e.onSaveSuccess(i), a && a();
    }).catch((i) => {
      e.onSaveFailure && e.onSaveFailure(i), i.response && i.response.status === 500 && s.error("Something went wrong Please try again later.. ");
    });
  }, S = (n) => {
    n.ctrlKey && n.key === "s" && (n.preventDefault(), d && !e.saveDisabled && m());
  }, b = y || "lg", u = !(d && f) || !!e.saveDisabled;
  return /* @__PURE__ */ c(
    g,
    {
      opened: v,
      onClose: a,
      title: x(e.title, "edit"),
      zIndex: 999,
      centered: !0,
      size: b,
      closeOnClickOutside: !1,
      trapFocus: !1,
      children: [
        e.headerContent,
        /* @__PURE__ */ t(
          D,
          {
            ref: o,
            onValidChange: C,
            id: e.id,
            ...e.options,
            onQueryData: e.onQueryData,
            children: /* @__PURE__ */ t("div", { onKeyDown: S, children: e.children })
          }
        ),
        /* @__PURE__ */ c("div", { className: "py-drawer-form-btn-container", children: [
          e.customBtn,
          /* @__PURE__ */ t(
            h,
            {
              onClick: a,
              leftSection: /* @__PURE__ */ t(w, { className: "py-button-icon" }),
              className: "py-cancel-filled-button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ c(
            h,
            {
              className: u ? "py-disabled-button" : "py-filled-button",
              disabled: u,
              onClick: m,
              leftSection: /* @__PURE__ */ t(R, { className: "py-button-icon" }),
              children: [
                /* @__PURE__ */ t("u", { children: "S" }),
                "ave"
              ]
            }
          )
        ] })
      ]
    }
  );
};
export {
  B as DialogEditForm
};
