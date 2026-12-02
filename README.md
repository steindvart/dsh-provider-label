# Model provider label

[![npm version](https://img.shields.io/npm/v/dsh-provider-label?style=flat-square&labelColor=1F2328&color=2DA44E&logo=npm&logoColor=white)](https://www.npmjs.com/package/dsh-provider-label)
[![npm downloads](https://img.shields.io/npm/dm/dsh-provider-label?style=flat-square&labelColor=1F2328&logo=npm&logoColor=white)](https://www.npmjs.com/package/dsh-provider-label)
[![CI status](https://img.shields.io/github/actions/workflow/status/steindvart/dsh-provider-label/ci.yml?branch=main&style=flat-square&label=ci&labelColor=1F2328)](https://github.com/steindvart/dsh-provider-label/actions/workflows/ci.yml)
[![MIT license](https://img.shields.io/npm/l/dsh-provider-label?style=flat-square&labelColor=1F2328&color=blue)](https://github.com/steindvart/dsh-provider-label/blob/main/LICENSE)
![dsh >=0.2.2-rc.1 <0.3.0](https://img.shields.io/badge/dsh-%3E%3D0.2.2--rc.1%20%3C0.3.0-38BDF8?style=flat-square&labelColor=1F2328)
[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/steindvart/dsh-provider-label)

English | [Русский](https://github.com/steindvart/dsh-provider-label/blob/main/README_RU.md) | [中文](https://github.com/steindvart/dsh-provider-label/blob/main/README_ZH.md)

A DeepSeek Harness plugin that shows the provider next to the model name in the model selector, so the same model from different providers is easy to tell apart.

![The composer's model button reads "DeepSeek Account · DeepSeek-V4.1-Flash High"](assets/label-example.png)

## What it changes

The model button in the composer and the Model row of its menu read "provider · model". The provider name is dimmed. When the composer is narrow, the provider name shrinks first, so the model name stays readable.

The model list itself does not change: each model already sits under its provider's heading. A badge from the provider's catalog keeps its usual place, before the name on the button and after it in the menu.

When the composer has no room for text, DSH shows the models icon instead, with or without the plugin. Turning the plugin off brings back the plain model name.

## Installation

The plugin supports DSH 0.2.2-rc.1 and later 0.2.x versions. It is built and tested against 0.2.2-rc.1 and 0.2.2-rc.2, and checked in DSH on 0.2.2-rc.2. In DSH, open Plugins → Add plugin and enter the npm package name `dsh-provider-label`. From the DSH command line:

```sh
dsh plugin --profile <profile> add dsh-provider-label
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

MIT, see [LICENSE](https://github.com/steindvart/dsh-provider-label/blob/main/LICENSE).
