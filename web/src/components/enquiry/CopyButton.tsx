'use client'

import { useState } from 'react'

import { buttonClassName } from '../ui/buttonClassName'

type CopyState = 'idle' | 'copied' | 'failed'

const LABELS: Record<CopyState, string> = {
  idle: 'Copy my message',
  copied: 'Copied',
  failed: 'Copy failed: select the text below instead',
}

export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<CopyState>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch (error) {
      console.warn('Clipboard write failed', error)
      setState('failed')
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={buttonClassName('outline', 'sm')}
      aria-live="polite"
    >
      {LABELS[state]}
    </button>
  )
}
