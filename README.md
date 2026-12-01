# Model provider label

English | [Русский](https://github.com/steindvart/dsh-model-provider-label/blob/main/README_RU.md) | [中文](https://github.com/steindvart/dsh-model-provider-label/blob/main/README_ZH.md)

A plugin for DeepSeek Harness (DSH). The model button in the composer shows only the model name. When several providers serve the same model, say DeepSeek V4 through the DeepSeek API and through OpenRouter, the button does not tell you which one the session uses. The plugin puts the provider name in front of the model name:

```
OpenRouter · DeepSeek V4
```

## What it changes

The model button in the composer and the Model row of its menu read "provider · model". The provider name is dimmed. When the composer is narrow, the provider name shrinks first, so the model name stays readable.

The model list itself does not change: each model already sits under its provider's heading. A badge from the provider's catalog keeps its usual place, before the name on the button and after it in the menu.

When the composer has no room for text, DSH shows the models icon instead, with or without the plugin. Turning the plugin off brings back the plain model name.

## Installation

The plugin supports DSH 0.2.2-rc.2 and later 0.2.x versions; it is tested on 0.2.2-rc.2. In DSH, open Plugins → Add plugin and enter the npm package name `dsh-model-provider-label`. From the DSH command line:

```sh
dsh plugin --profile <profile> add dsh-model-provider-label
```

The same form also accepts the repository's Git URL or a local checkout. The built `lib/` is committed to the repository, so there is nothing to build after cloning.

The plugin has no settings.

## Limitations

- The `/model` popup is drawn by another part of DSH that the plugin does not reach. It already groups models under provider headings.
- The button's tooltip and its screen reader name come from DSH and still name only the model.

## Development

Requires Node 24 or newer.

```sh
npm install
npm run check   # lint, types, lib/ build, and tests
```

The plugin fills the `conversation.input.model.label` slot that the DSH model selector (`@deepseek-ai/dsh-client-ui-model-selection`) declares for this kind of label.

## License

MIT, see [LICENSE](https://github.com/steindvart/dsh-model-provider-label/blob/main/LICENSE).
