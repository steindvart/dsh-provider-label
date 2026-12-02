# Провайдер модели

[![npm version](https://img.shields.io/npm/v/dsh-provider-label?style=flat-square&labelColor=1F2328&color=2DA44E&logo=npm&logoColor=white)](https://www.npmjs.com/package/dsh-provider-label)
[![npm downloads](https://img.shields.io/npm/dm/dsh-provider-label?style=flat-square&labelColor=1F2328&logo=npm&logoColor=white)](https://www.npmjs.com/package/dsh-provider-label)
[![CI status](https://img.shields.io/github/actions/workflow/status/steindvart/dsh-provider-label/ci.yml?branch=main&style=flat-square&label=ci&labelColor=1F2328)](https://github.com/steindvart/dsh-provider-label/actions/workflows/ci.yml)
[![MIT license](https://img.shields.io/npm/l/dsh-provider-label?style=flat-square&labelColor=1F2328&color=blue)](https://github.com/steindvart/dsh-provider-label/blob/main/LICENSE)
![dsh >=0.2.2-rc.1 <0.3.0](https://img.shields.io/badge/dsh-%3E%3D0.2.2--rc.1%20%3C0.3.0-38BDF8?style=flat-square&labelColor=1F2328)
[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/steindvart/dsh-provider-label)

[English](https://github.com/steindvart/dsh-provider-label/blob/main/README.md) | Русский | [中文](https://github.com/steindvart/dsh-provider-label/blob/main/README_ZH.md)

Плагин для DeepSeek Harness, который показывает провайдера рядом с названием модели в меню выбора модели, чтобы одну и ту же модель от разных провайдеров было легко различить.

![Кнопка выбора модели в поле ввода: «DeepSeek Account · DeepSeek-V4.1-Flash High»](assets/label-example.png)

## Что меняется

На кнопке выбора модели и в строке «Модель» её меню написано «провайдер · модель». Имя провайдера приглушено. Когда поле ввода узкое, первым сжимается имя провайдера, а название модели остаётся читаемым.

Сам список моделей не меняется: каждая модель и так стоит под заголовком своего провайдера. Бейдж из каталога провайдера остаётся на привычном месте: на кнопке перед названием, в меню после него.

Когда в поле ввода нет места для текста, DSH показывает вместо него значок моделей, с плагином и без. Если выключить плагин, вернётся прежнее название без провайдера.

## Установка

Плагин поддерживает DSH 0.2.2-rc.1 и следующие версии 0.2.x. Он собирается и проходит тесты на 0.2.2-rc.1 и 0.2.2-rc.2, а в самом DSH проверен на 0.2.2-rc.2. В DSH откройте «Плагины» → «Добавить плагин» и введите имя npm-пакета `dsh-provider-label`. Из командной строки DSH:

```sh
dsh plugin --profile <profile> add dsh-provider-label
```

Та же форма принимает Git URL репозитория или локальную копию. Собранный `lib/` лежит в репозитории, так что после клонирования собирать ничего не нужно.

Настроек у плагина нет.

## Ограничения

- Всплывающее окно `/model` рисует другая часть DSH, до которой плагин не достаёт. Там модели и так сгруппированы под заголовками провайдеров.
- Подсказка кнопки и её имя для экранного диктора приходят из DSH и по-прежнему называют только модель.

## Разработка

Нужен Node 24 или новее.

```sh
npm install
npm run check   # линтер, типы, сборка lib/ и тесты
```

Плагин заполняет слот `conversation.input.model.label`, который селектор моделей DSH (`@deepseek-ai/dsh-client-ui-model-selection`) объявляет как раз для такой подписи.

## Лицензия

MIT, см. [LICENSE](https://github.com/steindvart/dsh-provider-label/blob/main/LICENSE).
