import { ButtonLink } from '@/components/ui/ButtonLink'

/** Exported as 404.html, which Cloudflare serves with a real 404 status. */
export default function NotFound() {
  return (
    <section className="section-y text-center">
      <div className="page-wrap flex flex-col items-center gap-5">
        <p className="eyebrow">Page not found</p>
        <h1 className="font-serif text-h1 font-normal">
          This page has <em>moved</em>
        </h1>
        <p className="max-w-140 text-lead font-light text-soft">
          The link may be old or mistyped. Everything else is a click away.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/gallery" variant="outline">
            Portfolio
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
