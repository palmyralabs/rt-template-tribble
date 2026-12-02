import { jsx as t, Fragment as F, jsxs as a } from "react/jsx-runtime";
import { Modal as P, Button as c } from "@mantine/core";
import { useDisclosure as Q } from "@mantine/hooks";
import { forwardRef as _, useState as q, useRef as N, useImperativeHandle as A } from "react";
import { I as G } from "../../../chunks/index2.js";
import { M as r } from "../../../chunks/index4.js";
import { useSaveForm as J } from "../hooks/useSaveForm.js";
import { getTitle as D } from "../util/TitleUtil.js";
import { EditForm as U } from "./EditForm.js";
import { NewForm as X } from "./NewForm.js";
const le = _((e, g) => {
  const [m, { open: R, close: u }] = Q(!1), l = e.idKey || "id", M = e.dialogWidth || e.width, f = e.dialogHeight || e.height, h = e.dialogMinWidth || e.minWidth, E = e.size || M, [o, d] = q(void 0), k = N(0), S = e.gridRef, x = g || N(null);
  A(x, () => ({ setData: d }), [S]);
  const v = () => {
    d(void 0), u();
  }, I = (i) => {
    d(void 0), K(), u(), e.onSaveSuccess?.(i);
  }, K = () => {
    k.current += 1, S.current.refresh();
  }, T = (i) => {
    e.onSaveFailure?.(i);
  }, W = (i) => {
    e.onSaveSuccess?.(i);
  }, z = (i) => (v(), !1);
  o !== void 0 && !m && R();
  const {
    doCancel: b,
    doSaveClose: y,
    doSaveNew: O,
    handleKeyPress: s,
    setValid: C,
    isValid: n,
    formRef: w
  } = J({ onCancel: v, onComplete: I, onFailure: T, onSave: W }), V = e.EditFormlet, j = e.NewFormlet, H = o?.[l] ? D(e.title, "edit") : D(e.title, "new"), L = e.customDataSection?.new || "", B = e.customDataSection?.edit || "";
  return /* @__PURE__ */ t(F, { children: /* @__PURE__ */ a(
    P,
    {
      opened: m,
      onClose: b,
      onKeyDown: s,
      title: H,
      centered: !0,
      size: E,
      styles: {
        content: h ? { minWidth: h } : void 0,
        body: f ? { height: f, overflow: "auto" } : void 0
      },
      children: [
        o?.[l] ? /* @__PURE__ */ t(
          U,
          {
            setValid: C,
            formRef: w,
            onQueryFailure: z,
            handleKeyPress: s,
            options: e.options,
            customDataSection: B,
            ...e.options,
            id: o?.[l],
            FORMLET: V
          }
        ) : /* @__PURE__ */ t(
          X,
          {
            setValid: C,
            formRef: w,
            customDataSection: L,
            handleKeyPress: s,
            options: e.options,
            ...e.options,
            initialData: o,
            FORMLET: j
          }
        ),
        /* @__PURE__ */ a("div", { className: "py-drawer-form-btn-container", children: [
          /* @__PURE__ */ t(
            c,
            {
              className: "py-cancel-filled-button",
              onClick: b,
              tabIndex: -1,
              leftSection: /* @__PURE__ */ t(G, { className: "py-button-icon" }),
              children: "Cancel"
            }
          ),
          !o?.[l] && e.enableSaveVariants ? /* @__PURE__ */ a(F, { children: [
            /* @__PURE__ */ t("div", { children: /* @__PURE__ */ a(
              c,
              {
                disabled: !n,
                className: n ? "py-filled-button" : "py-disabled-button",
                onClick: O,
                leftSection: /* @__PURE__ */ t(r, { className: "py-button-icon" }),
                children: [
                  /* @__PURE__ */ t("u", { children: "S" }),
                  "ave & New"
                ]
              }
            ) }),
            /* @__PURE__ */ t("div", { children: /* @__PURE__ */ a(
              c,
              {
                disabled: !n,
                className: n ? "py-filled-button" : "py-disabled-button",
                onClick: y,
                leftSection: /* @__PURE__ */ t(r, { className: "py-button-icon" }),
                children: [
                  /* @__PURE__ */ t("u", { children: "S" }),
                  "ave & Close"
                ]
              }
            ) })
          ] }) : /* @__PURE__ */ t("div", { children: /* @__PURE__ */ a(
            c,
            {
              disabled: !n,
              className: n ? "py-filled-button" : "py-disabled-button",
              onClick: y,
              leftSection: /* @__PURE__ */ t(r, { className: "py-button-icon" }),
              children: [
                /* @__PURE__ */ t("u", { children: "S" }),
                "ave"
              ]
            }
          ) })
        ] })
      ]
    }
  ) });
});
export {
  le as SummaryDialogForm
};
