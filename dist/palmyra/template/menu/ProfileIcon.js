import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { Button as n, Popover as r } from "@mantine/core";
//#region src/palmyra/template/menu/ProfileIcon.tsx
var i = (i) => /* @__PURE__ */ t("div", {
	className: "profile-menu",
	children: [" ", /* @__PURE__ */ t(r, {
		width: 200,
		position: "bottom",
		withArrow: !0,
		children: [/* @__PURE__ */ e(r.Target, { children: /* @__PURE__ */ t(n, {
			variant: "transparent",
			size: "compact-md",
			children: ["Welcome ", i.displayName]
		}) }), /* @__PURE__ */ e(r.Dropdown, { children: /* @__PURE__ */ e("div", {
			className: "profile-menu-list-container",
			children: /* @__PURE__ */ t("ul", { children: [
				/* @__PURE__ */ e("li", { children: /* @__PURE__ */ e("span", {
					className: "profile-sub-menu",
					children: "Profile"
				}) }),
				/* @__PURE__ */ e("li", { children: /* @__PURE__ */ e("span", {
					className: "profile-sub-menu",
					children: "Settings"
				}) }),
				/* @__PURE__ */ e("li", { children: /* @__PURE__ */ e("span", {
					className: "profile-sub-menu",
					children: "Log out"
				}) })
			] })
		}) })]
	})]
});
//#endregion
export { i as ProfileIcon };
