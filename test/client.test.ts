/**
 * The built client bundle, loaded the way the DSH module loader loads it: a
 * classic script calling `window.__ModuleLoader__.load({ id, factory })`,
 * whose factory gets `require` for the shell's module table. The registered
 * label then renders with real React into jsdom. Run `npm run build` first
 * (`npm test` does).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { JSDOM } from 'jsdom'
import type { ComponentType } from 'react'
import packageJson from '../package.json' with { type: 'json' }

const require = createRequire(import.meta.url)
const React = require('react') as typeof import('react')
const { renderToStaticMarkup } = require('react-dom/server') as typeof import('react-dom/server')
const BUNDLE = new URL('../lib/client.js', import.meta.url)

interface Plugin { inject: string[], apply(ctx: unknown): void }
interface Registration { id: string, factory(require: (name: string) => unknown): Plugin }

function loadBundle() {
  const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', { url: 'http://127.0.0.1/app/' })
  const window = dom.window as unknown as Window & typeof globalThis & { __ModuleLoader__: { load(r: Registration): void } }
  Object.assign(globalThis, { window, document: window.document })
  let registration: Registration | undefined
  window.__ModuleLoader__ = { load: (r) => { registration = r } }
  window.eval(readFileSync(BUNDLE, 'utf8'))
  assert.ok(registration, 'the bundle registers itself through __ModuleLoader__.load')
  const shellModules: Record<string, unknown> = { 'react': React, 'react/jsx-runtime': require('react/jsx-runtime') }
  const plugin = registration.factory((name) => {
    if (!(name in shellModules)) throw new Error(`module "${name}" is not in the shell module table`)
    return shellModules[name]
  })
  return { window, registration, plugin }
}

/** Applies the plugin against fake `slots` and `locale` services and returns what it registered. */
function applyPlugin(plugin: Plugin, activeLocale = 'en') {
  const registered: Array<{ options: { name: string }, component: ComponentType<Record<string, unknown>> }> = []
  const injected: string[] = []
  const ctx = {
    slots: {
      inject(key: string, callback: () => void) { injected.push(key); callback() },
      register(options: { name: string }, component: ComponentType<Record<string, unknown>>) {
        registered.push({ options, component })
        return () => {}
      },
    },
    locale: {
      resolveText: (text: string | Record<string, string>) => typeof text === 'string' ? text : text[activeLocale] ?? text.en,
    },
  }
  plugin.apply(ctx)
  return { injected, registered }
}

function render(component: ComponentType<Record<string, unknown>>, props: Record<string, unknown>, window: Window): HTMLElement {
  const host = window.document.createElement('div')
  host.innerHTML = renderToStaticMarkup(React.createElement(component, props))
  return host
}

const base = {
  provider: { id: 'openrouter', name: 'OpenRouter' },
  model: { id: 'deepseek/deepseek-v4', name: 'DeepSeek V4' },
  selected: true,
}

test('the bundle registers under the package name and asks for slots and locale', () => {
  const { registration, plugin } = loadBundle()
  assert.equal(registration.id, packageJson.name)
  assert.deepEqual(plugin.inject, ['slots', 'locale'])
})

test('the factory adds one stylesheet owned by the plugin', () => {
  const { window } = loadBundle()
  const tags = window.document.querySelectorAll(`style[data-plugin="${packageJson.name}"]`)
  assert.equal(tags.length, 1)
})

test('apply fills the model label slot and nothing else', () => {
  const { plugin } = loadBundle()
  const { injected, registered } = applyPlugin(plugin)
  assert.deepEqual(injected, ['conversation.input.model.label'])
  assert.equal(registered.length, 1)
  assert.equal(registered[0]?.options.name, 'conversation.input.model.label')
})

test('the trigger reads "provider · model"', () => {
  const { window, plugin } = loadBundle()
  const label = applyPlugin(plugin).registered[0]!.component
  const node = render(label, { ...base, placement: 'trigger' }, window)
  assert.equal(node.textContent, 'OpenRouter·DeepSeek V4')
  assert.equal(node.querySelector('[aria-hidden="true"]')?.textContent, '·')
})

test('the root menu value reads "provider · model"', () => {
  const { window, plugin } = loadBundle()
  const label = applyPlugin(plugin).registered[0]!.component
  assert.equal(render(label, { ...base, placement: 'menu' }, window).textContent, 'OpenRouter·DeepSeek V4')
})

test('a model row shows only the model name', () => {
  const { window, plugin } = loadBundle()
  const label = applyPlugin(plugin).registered[0]!.component
  assert.equal(render(label, { ...base, placement: 'option' }, window).textContent, 'DeepSeek V4')
})

test('the badge text follows the active locale and keeps its side', () => {
  const { window, plugin } = loadBundle()
  const label = applyPlugin(plugin, 'ru').registered[0]!.component
  const model = { ...base.model, badge: { text: { en: 'New', ru: 'Новая' }, tone: 'success' } }
  assert.equal(render(label, { ...base, model, placement: 'trigger' }, window).textContent, 'OpenRouter·НоваяDeepSeek V4')
  assert.equal(render(label, { ...base, model, placement: 'option' }, window).textContent, 'DeepSeek V4Новая')
})
