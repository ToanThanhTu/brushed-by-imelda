export function Topline({ text }: { text: string | null }) {
  if (!text) return null
  return (
    <p className="bg-surface px-gutter py-2.5 text-center text-[0.6875rem] tracking-[0.14em] text-soft uppercase sm:text-xs sm:tracking-[0.2em]">
      {text}
    </p>
  )
}
