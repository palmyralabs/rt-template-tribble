import { jsxs as l, jsx as e } from "react/jsx-runtime";
import { Modal as C } from "@mantine/core";
import { useContext as D } from "react";
import { StoreFactoryContext as F } from "@palmyralabs/rt-forms";
import { F as t, a as k, b as w } from "../../../chunks/index3.js";
import { toast as i } from "react-toastify";
import '../../../assets/DeleteConfirmDialog.css';function M(s) {
  const { isOpen: m, onClose: d, contentData: c, onDelete: h, id: p, endPoint: g, label: o, aclCode: r, className: y } = s, u = D(F), n = r && s.aclCheck ? s.aclCheck(r) : !0, N = !n, f = (a) => {
    a.keyCode === 27 && d();
  }, v = () => {
    if (!n) {
      i.error("You do not have permission to perform this action");
      return;
    }
    u.getFormStore({}, g, p).remove({}).then((a) => {
      o && i.success(`${o} deleted successfully`), h(), d();
    }).catch((a) => {
      i.error(a?.response?.data?.errorMessage || "Delete failed");
    });
  };
  return /* @__PURE__ */ l(
    C,
    {
      opened: m,
      onClose: d,
      onKeyDown: f,
      className: y || "",
      centered: !0,
      zIndex: 999,
      withCloseButton: !1,
      padding: 0,
      radius: "lg",
      size: 420,
      children: [
        /* @__PURE__ */ l("div", { className: "py-del-dialog-header", children: [
          /* @__PURE__ */ e("div", { className: "py-del-dialog-icon", children: /* @__PURE__ */ e(t, {}) }),
          /* @__PURE__ */ l("div", { className: "py-del-dialog-heading", children: [
            /* @__PURE__ */ l("p", { className: "py-del-dialog-title", children: [
              "Delete ",
              o
            ] }),
            /* @__PURE__ */ e("p", { className: "py-del-dialog-sub", children: "This action cannot be undone" })
          ] }),
          /* @__PURE__ */ e("button", { className: "py-del-dialog-close", onClick: d, children: /* @__PURE__ */ e(k, {}) })
        ] }),
        /* @__PURE__ */ l("div", { className: "py-del-dialog-body", children: [
          /* @__PURE__ */ l("div", { className: "py-del-dialog-warning", children: [
            /* @__PURE__ */ e(w, { className: "py-del-dialog-warning-icon" }),
            /* @__PURE__ */ l("p", { children: [
              "Are you sure you want to permanently delete this",
              " ",
              /* @__PURE__ */ e("span", { className: "py-del-dialog-strong", children: o }),
              "? All associated data will be removed."
            ] })
          ] }),
          c?.length > 0 && /* @__PURE__ */ l("div", { className: "py-del-dialog-records", children: [
            /* @__PURE__ */ e("div", { className: "py-del-dialog-records-head", children: "Record Details" }),
            /* @__PURE__ */ e("div", { className: "py-del-dialog-records-body", children: c.map((a, b) => /* @__PURE__ */ l("div", { className: "py-del-dialog-record", children: [
              /* @__PURE__ */ e("span", { className: "py-del-dialog-record-label", children: a.label }),
              /* @__PURE__ */ e("span", { className: "py-del-dialog-record-value", children: a.value ?? "—" })
            ] }, b)) })
          ] })
        ] }),
        /* @__PURE__ */ l("div", { className: "py-del-dialog-footer", children: [
          /* @__PURE__ */ e("button", { className: "py-del-dialog-cancel", onClick: d, children: "Cancel" }),
          /* @__PURE__ */ l("button", { className: "py-del-dialog-delete", onClick: v, disabled: N, children: [
            /* @__PURE__ */ e(t, {}),
            "Delete"
          ] })
        ] })
      ]
    }
  );
}
export {
  M as DeleteConfirmDialog
};
