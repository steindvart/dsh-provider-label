import { test } from 'node:test'
import assert from 'node:assert/strict'
import { labelParts } from '../src/client/label.ts'
import type { ModelLabelOwner } from '@deepseek-ai/dsh-client-ui-model-selection/client'

function owner(overrides: Partial<ModelLabelOwner> = {}): ModelLabelOwner {
  return {
    provider: { id: 'openrouter', name: 'OpenRouter' },
    model: { id: 'deepseek/deepseek-v4', name: 'DeepSeek V4' },
    placement: 'trigger',
    selected: true,
    ...overrides,
  } as ModelLabelOwner
}

test('the trigger and the root menu value carry the provider name', () => {
  assert.deepEqual(labelParts(owner({ placement: 'trigger' })), { provider: 'OpenRouter', name: 'DeepSeek V4' })
  assert.deepEqual(labelParts(owner({ placement: 'menu' })), { provider: 'OpenRouter', name: 'DeepSeek V4' })
})

test('a model row in the list keeps the plain name: its group heading already names the provider', () => {
  assert.deepEqual(labelParts(owner({ placement: 'option' })), { name: 'DeepSeek V4' })
})

test('a provider without a display name falls back to its id', () => {
  assert.deepEqual(
    labelParts(owner({ provider: { id: 'local-ollama', name: '  ' } })),
    { provider: 'local-ollama', name: 'DeepSeek V4' },
  )
})

test('a provider with neither a name nor an id shows no provider part', () => {
  assert.deepEqual(labelParts(owner({ provider: { id: '', name: '' } })), { name: 'DeepSeek V4' })
})

test('the provider name is trimmed', () => {
  assert.equal(labelParts(owner({ provider: { id: 'x', name: ' OpenRouter ' } })).provider, 'OpenRouter')
})

test('the badge goes before the name on the trigger and after it in menus, as the built-in label places it', () => {
  const badge = { text: { en: 'New', ru: 'Новая' }, tone: 'info' as const }
  const model = { id: 'deepseek-v4', name: 'DeepSeek V4', badge }
  assert.deepEqual(labelParts(owner({ model, placement: 'trigger' })).badge, { ...badge, side: 'before' })
  assert.deepEqual(labelParts(owner({ model, placement: 'menu' })).badge, { ...badge, side: 'after' })
  assert.deepEqual(labelParts(owner({ model, placement: 'option' })).badge, { ...badge, side: 'after' })
})
