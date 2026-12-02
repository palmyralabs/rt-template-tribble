import { jsx as i } from "react/jsx-runtime";
import { useState as b, useRef as k, useEffect as w } from "react";
import { Checkbox as S } from "@mantine/core";
import { getFilteredRowModel as x } from "@tanstack/react-table";
const z = (h) => {
  const { selectable: l, idKey: a, dataRef: R, onSelectionChange: d } = h, [c, u] = b({}), n = k({}), f = !!l, g = l === "multi" || l === !0, p = (t) => {
    u((r) => {
      const e = typeof t == "function" ? t(r) : t;
      return Object.keys(e).forEach((o) => {
        if (e[o]) {
          const s = (R.current || []).find((C) => String(C[a]) === o);
          s && (n.current[o] = s);
        }
      }), Object.keys(n.current).forEach((o) => {
        e[o] || delete n.current[o];
      }), e;
    });
  }, m = Object.keys(c).filter((t) => c[t]).map((t) => n.current[t]).filter(Boolean);
  return w(() => {
    f && d && d(m);
  }, [c]), { enabled: f, getTableOptions: () => ({
    state: { rowSelection: c },
    enableRowSelection: !0,
    enableMultiRowSelection: g,
    onRowSelectionChange: p,
    getRowId: (t) => String(t[a]),
    getFilteredRowModel: x(),
    debug: !1
  }), preProcessColumns: (t) => {
    const r = {
      id: "select",
      header: g ? ({ table: e }) => {
        const o = (() => {
          try {
            return e.getIsAllRowsSelected();
          } catch {
            return !1;
          }
        })(), s = (() => {
          try {
            return e.getIsSomeRowsSelected();
          } catch {
            return !1;
          }
        })();
        return /* @__PURE__ */ i(
          S,
          {
            size: "xs",
            checked: o,
            indeterminate: s,
            onChange: e.getToggleAllRowsSelectedHandler()
          }
        );
      } : () => null,
      cell: ({ row: e }) => /* @__PURE__ */ i("div", { onClick: (o) => o.stopPropagation(), children: /* @__PURE__ */ i(
        S,
        {
          size: "xs",
          checked: e.getIsSelected(),
          disabled: !e.getCanSelect(),
          indeterminate: e.getIsSomeSelected(),
          onChange: e.getToggleSelectedHandler()
        }
      ) })
    };
    t.unshift(r);
  }, selectedRows: m, clear: () => {
    u({}), n.current = {};
  } };
};
export {
  z as useGridSelection
};
