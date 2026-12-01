/**
 * What the model label shows, decided apart from React so it can be tested
 * on its own. The selector passes the same owner props to every placement;
 * this module picks the parts for one of them.
 */

import type { ModelLabelOwner } from '@deepseek-ai/dsh-client-ui-model-selection/client'

type Badge = NonNullable<ModelLabelOwner['model']['badge']>

/** The pieces of one label, left to right apart from the badge side. */
export interface LabelParts {
  /** Provider display name; absent where the selector already names the provider. */
  provider?: string
  /** The catalog model name, kept verbatim. */
  name: string
  /** The catalog badge and the side of the name it goes on. */
  badge?: Badge & { side: 'before' | 'after' }
}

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
export function labelParts(owner: Pick<ModelLabelOwner, 'provider' | 'model' | 'placement'>): LabelParts {
  const { provider, model, placement } = owner
  const parts: LabelParts = { name: model.name }
  if (placement !== 'option') {
    const shown = provider.name.trim() || provider.id.trim()
    if (shown !== '') parts.provider = shown
  }
  if (model.badge !== undefined) {
    parts.badge = { ...model.badge, side: placement === 'trigger' ? 'before' : 'after' }
  }
  return parts
}
