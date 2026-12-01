import { type RefObject, useEffect, useEffectEvent, useRef } from 'react'

/** True when the press and release both land outside the dialog box. */
function isOutside(event: PointerEvent, dialog: HTMLDialogElement): boolean {
  const box = dialog.getBoundingClientRect()
  return (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  )
}

/**
 * Drives a native <dialog> as a modal from React state. The browser supplies focus
 * containment, an inert page, Escape and back-gesture closing and focus return, so none of
 * that is rebuilt here.
 *
 * Click-outside uses closedby="any" where supported, and a pointer check elsewhere (Safari).
 * It tests the pointer position, not the event target, because the dialog is also the target
 * for its own padding.
 */
export function useModalDialog(
  open: boolean,
  onClose: () => void,
): RefObject<HTMLDialogElement | null> {
  const ref = useRef<HTMLDialogElement>(null)
  const handleClose = useEffectEvent(onClose)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return

    const onDialogClose = () => handleClose()
    dialog.addEventListener('close', onDialogClose)
    dialog.setAttribute('closedby', 'any')

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('close', onDialogClose)
    }

    let pressedOutside = false
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event, dialog)
    }
    // Requiring press AND release outside stops a text-selection drag from closing it.
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event, dialog)) dialog.close()
    }
    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)

    return () => {
      dialog.removeEventListener('close', onDialogClose)
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  return ref
}
