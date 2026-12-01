/**
 * The label the plugin puts into `conversation.input.model.label`. The slot
 * replaces the selector's built-in label, the catalog name plus its optional
 * badge, so this component draws both again and adds the provider.
 */

import type { ReactNode } from 'react'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-model-selection/client'
import { labelParts, type LabelParts } from './label.ts'
import css from './ProviderLabel.module.css'

type Badge = NonNullable<LabelParts['badge']>

/** Owner props of the slot; the session standard props are not used. */
export type ProviderLabelProps = Pick<PropsRuntime<'conversation.input.model.label'>, 'provider' | 'model' | 'placement'>

/** Picks the active-locale string of a provider-authored badge text. */
export type ResolveText = (text: Badge['text']) => string

const TONE_CLASS: Record<Badge['tone'], string | undefined> = {
  neutral: css.toneNeutral,
  info: css.toneInfo,
  success: css.toneSuccess,
  warning: css.toneWarning,
}

/**
 * Build the slot component around the locale resolver.
 * @param resolveText - resolves a badge's localized text.
 * @returns the component to register.
 */
export function createProviderLabel(resolveText: ResolveText): (props: ProviderLabelProps) => ReactNode {
  function badgeTag(badge: Badge): ReactNode {
    return <span className={`${css.badge} ${TONE_CLASS[badge.tone] ?? css.toneNeutral}`}>{resolveText(badge.text)}</span>
  }

  return function ProviderLabel(props: ProviderLabelProps): ReactNode {
    const { provider, name, badge } = labelParts(props)
    return (
      <span className={css.label}>
        {provider !== undefined && (
          <>
            <span className={css.provider}>{provider}</span>
            <span className={css.separator} aria-hidden="true">·</span>
          </>
        )}
        {badge?.side === 'before' && badgeTag(badge)}
        <span className={css.name}>{name}</span>
        {badge?.side === 'after' && badgeTag(badge)}
      </span>
    )
  }
}
