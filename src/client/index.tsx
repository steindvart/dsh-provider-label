/**
 * dsh-model-provider-label Client half. The build wraps this module into
 * `window.__ModuleLoader__.load({ id, factory })`; its exports `inject` and
 * `apply` form the Cordis plugin.
 */

import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-model-selection/client'
import { createProviderLabel } from './ProviderLabel.tsx'

export const inject = ['slots', 'locale']

export function apply(ctx: Context): void {
  const ProviderLabel = createProviderLabel(text => ctx.locale.resolveText(text))
  // `inject` re-registers the label whenever the model selector declares the slot again.
  ctx.slots.inject('conversation.input.model.label', () => ctx.slots.register({
    name: 'conversation.input.model.label',
  }, ProviderLabel))
}
