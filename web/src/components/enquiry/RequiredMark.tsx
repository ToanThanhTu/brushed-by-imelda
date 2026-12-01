/** The visible marker; the `required` attribute on the control is what screen readers announce. */
export function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-accent">
      {' '}
      *
    </span>
  )
}
