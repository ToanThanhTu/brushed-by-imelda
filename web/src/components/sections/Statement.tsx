import { Emphasis } from '../ui/Emphasis'

export function Statement({ text, signature }: { text: string; signature: string }) {
  return (
    <section className="bg-surface section-y">
      <div className="page-wrap">
        <div className="mx-auto max-w-245 text-center">
          <p className="font-serif text-statement accent-em">
            <Emphasis text={text} />
          </p>
          <p className="mt-7 font-serif text-[1.375rem] text-muted italic">{signature}</p>
        </div>
      </div>
    </section>
  )
}
