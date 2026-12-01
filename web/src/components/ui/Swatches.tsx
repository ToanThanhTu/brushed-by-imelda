interface SwatchesProps {
  colors: readonly string[]
  size?: number
  /** Without a label the row is decorative and hidden from assistive technology. */
  label?: string
}

/** A row of round makeup pans. */
export function Swatches({ colors, size = 14, label }: SwatchesProps) {
  return (
    <span
      className="inline-flex items-center gap-1.5"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {colors.map((color) => (
        <span
          key={color}
          className="inline-block flex-none rounded-full shadow-[inset_0_0_0_1px_rgb(46_34_32/0.08),0_1px_2px_rgb(46_34_32/0.18)]"
          style={{ backgroundColor: color, width: size, height: size }}
        />
      ))}
    </span>
  )
}
