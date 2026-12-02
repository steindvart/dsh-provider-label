# 模型提供方标签

[![npm version](https://img.shields.io/npm/v/dsh-provider-label?style=flat-square&labelColor=1F2328&color=2DA44E&logo=npm&logoColor=white)](https://www.npmjs.com/package/dsh-provider-label)
[![npm downloads](https://img.shields.io/npm/dm/dsh-provider-label?style=flat-square&labelColor=1F2328&logo=npm&logoColor=white)](https://www.npmjs.com/package/dsh-provider-label)
[![CI status](https://img.shields.io/github/actions/workflow/status/steindvart/dsh-provider-label/ci.yml?branch=main&style=flat-square&label=ci&labelColor=1F2328)](https://github.com/steindvart/dsh-provider-label/actions/workflows/ci.yml)
[![MIT license](https://img.shields.io/npm/l/dsh-provider-label?style=flat-square&labelColor=1F2328&color=blue)](https://github.com/steindvart/dsh-provider-label/blob/main/LICENSE)
![dsh >=0.2.2-rc.1 <0.3.0](https://img.shields.io/badge/dsh-%3E%3D0.2.2--rc.1%20%3C0.3.0-38BDF8?style=flat-square&labelColor=1F2328)
[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/steindvart/dsh-provider-label)

[English](https://github.com/steindvart/dsh-provider-label/blob/main/README.md) | [Русский](https://github.com/steindvart/dsh-provider-label/blob/main/README_RU.md) | 中文

一个 DeepSeek Harness 插件，在模型选择器中的模型名称旁显示提供方，便于区分不同提供方提供的同一模型。

![输入框的模型按钮显示“DeepSeek Account · DeepSeek-V4.1-Flash High”](assets/label-example.png)

## 变化

输入框中的模型按钮及其菜单的“模型”一行显示为“提供方 · 模型”。提供方名称以较浅的颜色显示。输入框较窄时，提供方名称先收缩，模型名称保持可读。

模型列表本身不变：每个模型已位于其提供方的标题下。提供方目录中的徽标保持原位：在按钮上位于名称之前，在菜单中位于名称之后。

输入框容不下文字时，无论是否启用插件，DSH 都会改为显示模型图标。关闭插件后恢复为仅显示模型名称。

## 安装

插件支持 DSH 0.2.2-rc.1 及之后的 0.2.x 版本。插件在 0.2.2-rc.1 和 0.2.2-rc.2 上均可构建并通过测试，并在 DSH 0.2.2-rc.2 上实际验证。在 DSH 中打开“插件”→“添加插件”，输入 npm 包名 `dsh-provider-label`。也可以使用 DSH 命令行：

```sh
dsh plugin --profile <profile> add dsh-provider-label
```

同一表单也接受仓库的 Git URL 或本地副本。构建好的 `lib/` 已提交到仓库，克隆后无需构建。

插件没有设置项。

## 限制

- `/model` 弹窗由 DSH 的另一部分绘制，插件无法修改。该弹窗已按提供方标题分组显示模型。
- 按钮的提示文字和屏幕阅读器名称由 DSH 提供，仍只包含模型名称。

## 开发

需要 Node 24 或更高版本。

```sh
npm install
npm run check   # 代码检查、类型检查、构建 lib/ 和测试
```

插件填充 DSH 模型选择器（`@deepseek-ai/dsh-client-ui-model-selection`）为此类标签声明的 `conversation.input.model.label` 插槽。

## 许可证

MIT，见 [LICENSE](https://github.com/steindvart/dsh-provider-label/blob/main/LICENSE)。
