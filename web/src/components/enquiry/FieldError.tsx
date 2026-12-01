import { Icon } from '../ui/Icon'

/** Icon plus text, so an error never relies on colour alone. */
export function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="flex items-center gap-1.5 text-sm text-danger">
      <Icon name="alert" className="size-4" />
      {message}
    </p>
  )
}
