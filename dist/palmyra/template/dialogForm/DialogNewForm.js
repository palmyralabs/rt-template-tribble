import { jsxs as c, jsx as n } from "react/jsx-runtime";
import { Modal as w, Button as D } from "@mantine/core";
import { PalmyraNewForm as R } from "@palmyralabs/rt-forms";
import { topic as k } from "@palmyralabs/ts-utils";
import { useState as F, useRef as N } from "react";
import { toast as o } from "react-toastify";
import { F as x } from "../../../chunks/index.js";
import { I as z } from "../../../chunks/index2.js";
import { getTitle as M } from "../util/TitleUtil.js";
const T = (e) => {
  const { onClose: i, open: v, onRefresh: l, size: y, refreshTopic: r } = e, [d, g] = F(!1), s = e.formRef ? e.formRef : N(null), u = e.aclCode && e.aclCheck ? e.aclCheck(e.aclCode) : !0, C = (t, a) => {
    const h = { ...t?.current?.getData() || {}, ...a || {} };
    return t.current?.setData(h), h;
  }, f = () => {
    if (!u) {
      o.error("You do not have permission to perform this action");
      return;
    }
    e.customRequestData && C(s, e.customRequestData), (e.saveOverride ? e.saveOverride(s.current?.getData()) : s.current.saveData()).then(async (a) => {
      e.successMsg && o.success(e.successMsg), l && l(), r && k.publish(r, {}), e.onSaveSuccess && await e.onSaveSuccess(a), i && i();
    }).catch((a) => {
      e.onSaveFailure && e.onSaveFailure(a), a.response && a.response.status === 500 && o.error("Something went wrong Please try again later.. ");
    });
  }, S = (t) => {
    t.ctrlKey && t.key === "s" && (t.preventDefault(), d && !e.saveDisabled && f());
  }, b = y || "lg", m = !(d && u) || !!e.saveDisabled;
  return /* @__PURE__ */ c(
    w,
    {
      opened: v,
      onClose: i,
      title: M(e.title, "new"),
      zIndex: 999,
      centered: !0,
      size: b,
      closeOnClickOutside: !1,
      trapFocus: !1,
      children: [
        e.headerContent,
        /* @__PURE__ */ n(
          R,
          {
            onValidChange: g,
            ...e.options,
            onQueryData: e.onQueryData,
            ref: s,
            children: /* @__PURE__ */ n("div", { onKeyDown: S, children: e.children })
          }
        ),
        /* @__PURE__ */ c("div", { className: "py-drawer-form-btn-container", children: [
          e.customBtn,
          /* @__PURE__ */ n(
            D,
            {
              onClick: i,
              leftSection: /* @__PURE__ */ n(z, { className: "py-button-icon" }),
              className: "py-cancel-filled-button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ c(
            D,
            {
              className: m ? "py-disabled-button" : "py-filled-button",
              disabled: m,
              onClick: f,
              leftSection: /* @__PURE__ */ n(x, { className: "py-button-icon" }),
              children: [
                /* @__PURE__ */ n("u", { children: "S" }),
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
  T as DialogNewForm
};
