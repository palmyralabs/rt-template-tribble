import { jsx as t, jsxs as a, Fragment as H } from "react/jsx-runtime";
import { Drawer as L, Button as d } from "@mantine/core";
import { forwardRef as B, useState as P, useRef as y, useImperativeHandle as Q } from "react";
import { I as _ } from "../../../chunks/index2.js";
import { M as s } from "../../../chunks/index4.js";
import { useSaveForm as q } from "../hooks/useSaveForm.js";
import { getTitle as w } from "../util/TitleUtil.js";
import { EditForm as A } from "./EditForm.js";
import { NewForm as G } from "./NewForm.js";
const ne = B((e, C) => {
  const c = e.idKey || "id", N = e.dialogWidth || e.width, m = e.dialogHeight || e.height, u = e.dialogMinWidth || e.minWidth, F = e.size || N || "600px", [n, l] = P(void 0), g = y(0), f = e.gridRef, D = C || y(null);
  Q(D, () => ({ setData: l }), [f]);
  const r = () => {
    l(void 0);
  }, R = (i) => {
    l(void 0), E(), e.onSaveSuccess?.(i);
  }, E = () => {
    g.current += 1, f.current.refresh();
  }, M = (i) => (r(), !1), x = (i) => {
    e.onSaveFailure?.(i);
  }, k = (i) => {
    e.onSaveSuccess?.(i);
  }, {
    doCancel: I,
    doSaveClose: h,
    doSaveNew: O,
    handleKeyPress: v,
    setValid: S,
    isValid: o,
    formRef: b
  } = q({ onCancel: r, onComplete: R, onFailure: x, onSave: k }), T = n != null, W = e.EditFormlet, z = e.NewFormlet, K = n?.[c] ? w(e.title, "edit") : w(e.title, "new"), V = e.customDataSection?.new || "", j = e.customDataSection?.edit || "";
  return /* @__PURE__ */ t(
    L,
    {
      position: "right",
      opened: T,
      onClose: r,
      title: K,
      size: F,
      styles: {
        content: u ? { minWidth: u } : void 0,
        body: m ? { height: m, overflow: "auto" } : void 0
      },
      children: /* @__PURE__ */ a("div", { className: "py-drawer-content-container", children: [
        n?.[c] ? /* @__PURE__ */ t(
          A,
          {
            setValid: S,
            formRef: b,
            onQueryFailure: M,
            handleKeyPress: v,
            options: e.options,
            customDataSection: j,
            ...e.options,
            id: n?.[c],
            FORMLET: W
          }
        ) : /* @__PURE__ */ t(
          G,
          {
            setValid: S,
            formRef: b,
            customDataSection: V,
            handleKeyPress: v,
            options: e.options,
            ...e.options,
            initialData: n,
            FORMLET: z
          }
        ),
        /* @__PURE__ */ a("div", { className: "py-drawer-form-btn-container", children: [
          /* @__PURE__ */ t("div", { children: /* @__PURE__ */ t(
            d,
            {
              className: "py-cancel-filled-button",
              onClick: I,
              tabIndex: -1,
              leftSection: /* @__PURE__ */ t(_, { className: "py-button-icon" }),
              children: "Cancel"
            }
          ) }),
          !n?.[c] && e.enableSaveVariants ? /* @__PURE__ */ a(H, { children: [
            /* @__PURE__ */ t("div", { children: /* @__PURE__ */ a(
              d,
              {
                disabled: !o,
                className: o ? "py-filled-button" : "py-disabled-button",
                onClick: O,
                leftSection: /* @__PURE__ */ t(s, { className: "py-button-icon" }),
                children: [
                  /* @__PURE__ */ t("u", { children: "S" }),
                  "ave & New"
                ]
              }
            ) }),
            /* @__PURE__ */ t("div", { children: /* @__PURE__ */ a(
              d,
              {
                disabled: !o,
                className: o ? "py-filled-button" : "py-disabled-button",
                onClick: h,
                leftSection: /* @__PURE__ */ t(s, { className: "py-button-icon" }),
                children: [
                  /* @__PURE__ */ t("u", { children: "S" }),
                  "ave & Close"
                ]
              }
            ) })
          ] }) : /* @__PURE__ */ t("div", { children: /* @__PURE__ */ a(
            d,
            {
              disabled: !o,
              className: o ? "py-filled-button" : "py-disabled-button",
              onClick: h,
              leftSection: /* @__PURE__ */ t(s, { className: "py-button-icon" }),
              children: [
                /* @__PURE__ */ t("u", { children: "S" }),
                "ave"
              ]
            }
          ) })
        ] })
      ] })
    }
  );
});
export {
  ne as SummaryDrawerForm
};
