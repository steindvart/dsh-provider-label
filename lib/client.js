window.__ModuleLoader__.load({
	id: "dsh-model-provider-label",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		// src/client/label.ts
		/**
		* Split the slot's owner props into the parts of the label.
		*
		* The trigger and the root menu value show the provider before the model
		* name. A model row in the list leaves it out: the row sits under its
		* provider's group heading. The badge keeps the built-in placement, before
		* the name on the trigger and after it in menus.
		* @param owner - the `conversation.input.model.label` owner props.
		* @returns the parts to render.
		*/
		function labelParts(owner) {
			const { provider, model, placement } = owner;
			const parts = { name: model.name };
			if (placement !== "option") {
				const shown = provider.name.trim() || provider.id.trim();
				if (shown !== "") parts.provider = shown;
			}
			if (model.badge !== void 0) parts.badge = {
				...model.badge,
				side: placement === "trigger" ? "before" : "after"
			};
			return parts;
		}
		// \0dsh-model-provider-label-css:src/client/ProviderLabel.module.css.mjs
		const css = ".dshmpl_label_UdxVQa{vertical-align:bottom;white-space:nowrap;align-items:baseline;gap:4px;min-width:0;max-width:100%;display:inline-flex}.dshmpl_provider_UdxVQa{text-overflow:ellipsis;min-width:3ch;color:var(--dsw-alias-label-caption,var(--dsw-alias-label-secondary));flex:0 4 auto;overflow:hidden}.dshmpl_separator_UdxVQa{color:var(--dsw-alias-label-caption,var(--dsw-alias-label-secondary));flex:none}.dshmpl_name_UdxVQa{text-overflow:ellipsis;flex:0 auto;min-width:0;overflow:hidden}.dshmpl_badge_UdxVQa{border-radius:var(--dsw-radius-sm,4px);color:var(--tone);background:color-mix(in srgb, var(--tone) 14%, transparent);flex:none;align-self:center;padding:0 5px;font-size:11px;font-weight:500;line-height:16px}.dshmpl_toneNeutral_UdxVQa{--tone:var(--dsw-alias-label-secondary)}.dshmpl_toneInfo_UdxVQa{--tone:var(--dsw-alias-brand-primary)}.dshmpl_toneSuccess_UdxVQa{--tone:var(--dsw-alias-state-success-primary)}.dshmpl_toneWarning_UdxVQa{--tone:var(--dsw-alias-state-warn-primary)}";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=\"dsh-model-provider-label/ProviderLabel.module.css\"]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-model-provider-label";
			tag.dataset.pluginCss = "dsh-model-provider-label/ProviderLabel.module.css";
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var ProviderLabel_module_css_default = {
			"badge": "dshmpl_badge_UdxVQa",
			"label": "dshmpl_label_UdxVQa",
			"name": "dshmpl_name_UdxVQa",
			"provider": "dshmpl_provider_UdxVQa",
			"separator": "dshmpl_separator_UdxVQa",
			"toneInfo": "dshmpl_toneInfo_UdxVQa",
			"toneNeutral": "dshmpl_toneNeutral_UdxVQa",
			"toneSuccess": "dshmpl_toneSuccess_UdxVQa",
			"toneWarning": "dshmpl_toneWarning_UdxVQa"
		};
		// src/client/ProviderLabel.tsx
		const TONE_CLASS = {
			neutral: ProviderLabel_module_css_default.toneNeutral,
			info: ProviderLabel_module_css_default.toneInfo,
			success: ProviderLabel_module_css_default.toneSuccess,
			warning: ProviderLabel_module_css_default.toneWarning
		};
		/**
		* Build the slot component around the locale resolver.
		* @param resolveText - resolves a badge's localized text.
		* @returns the component to register.
		*/
		function createProviderLabel(resolveText) {
			function badgeTag(badge) {
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: `${ProviderLabel_module_css_default.badge} ${TONE_CLASS[badge.tone] ?? ProviderLabel_module_css_default.toneNeutral}`,
					children: resolveText(badge.text)
				});
			}
			return function ProviderLabel(props) {
				const { provider, name, badge } = labelParts(props);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: ProviderLabel_module_css_default.label,
					children: [
						provider !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ProviderLabel_module_css_default.provider,
							children: provider
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ProviderLabel_module_css_default.separator,
							"aria-hidden": "true",
							children: "·"
						})] }),
						badge?.side === "before" && badgeTag(badge),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ProviderLabel_module_css_default.name,
							children: name
						}),
						badge?.side === "after" && badgeTag(badge)
					]
				});
			};
		}
		// src/client/index.tsx
		const inject = ["slots", "locale"];
		function apply(ctx) {
			const ProviderLabel = createProviderLabel((text) => ctx.locale.resolveText(text));
			ctx.slots.inject("conversation.input.model.label", () => ctx.slots.register({ name: "conversation.input.model.label" }, ProviderLabel));
		}
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
