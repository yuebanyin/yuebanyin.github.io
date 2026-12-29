import { useState } from 'react'

type CopyState = 'idle' | 'copied' | 'error'

export function useCopyToClipboard() {
  const [state, setState] = useState<CopyState>('idle')

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
      window.setTimeout(() => setState('idle'), 2400)
    } catch (error) {
      setState('error')
      console.error('Unable to copy the email address to the clipboard.', error)
    }
  }

  return { state, copy }
}
