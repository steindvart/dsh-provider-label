# dsh-provider-label

A Client-only DSH plugin (profile bundle): writes "provider · model" on the composer's model button and in the Model row of its menu. It fills the `conversation.input.model.label` slot declared by `@deepseek-ai/dsh-client-ui-model-selection`; the owner props, placements, and limits of that slot are in that package's README, under "Model label extensions".

## Layout

- `src/client/label.ts` – the pure decision: which parts (provider, name, badge and its side) each placement shows. Behaviour changes start here, test-first in `test/label.test.ts`.
- `src/client/ProviderLabel.tsx` + `ProviderLabel.module.css` – the React component. A slot contribution replaces the selector's built-in label entirely, so it redraws the catalog badge too.
- `src/client/index.tsx` – registers the component into the slot.
- `src/index.ts` – an empty Host `apply`; the patch row exists so the bundle shows up in Plugins and can be switched off.
- `lib/` – the built `index.js` and `client.js`, committed: DSH reads them straight from the checkout. CI fails when they differ from a fresh build.
- `test/client.test.ts` – loads the built `lib/client.js` the way the DSH module loader does and renders the label in jsdom.

## Rules

- `npm run check` (ESLint, `tsc`, build, tests) is green and the fresh `lib/` is committed before every commit.
- Import `@deepseek-ai/*` only as types; services come from `ctx`. The build rejects value imports. The Client takes only `react` and `react/jsx-runtime` from the shell's module table, so shell components such as `Tag` from `dsh-client-ui-primitives` are drawn locally in CSS.
- Colours come from DSH theme tokens (`--dsw-alias-*`) so the label follows light and dark themes.
- The plugin has no UI strings of its own; `locale/*.json` holds only Plugin Manager metadata (`en`, `ru`, `zh`, each pointing `meta.detail` at its README).
- Take DSH facts from the built-in `dsh-doc` skill and the installed sources; `../dsh-loadout-manager/AGENTS.md` explains how to search inside `app.asar`.
- The compatibility floor in `engines.dsh` is `0.2.2-rc.1`, while `devDependencies` stay at the version tested in DSH (`0.2.2-rc.2`). After touching anything that leans on DSH APIs, install the floor versions in a scratch copy and run `npm run check` before claiming the floor still holds.
- Commits are in English, conventional commits (`type(scope): description`). Releases, tags, pushes, and installing the bundle into the user's `desktop` DSH profile happen only after the user's explicit yes; changes are checked in the dev profile `dsh-provider-label-dev`, as the `dsh-plugin-dev` skill describes, which needs no permission; the release flow is the same as in `../dsh-loadout-manager/AGENTS.md` (Workflow).
- Client changes reach the open Web GUI after a page reload.
