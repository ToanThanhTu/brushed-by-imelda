'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

import { mailtoHref } from '@/lib/mailto'
import { whatsappHref } from '@/lib/whatsapp'
import {
  composeEnquiry,
  EnquiryFormSchema,
  type EnquiryFormValues,
  NOT_SURE_OPTION,
} from '@/modules/enquiry'
// Enums are the client-safe part of a module; the barrel pulls in server-only code.
import { SERVICE_TYPE_LABELS, SERVICE_TYPES } from '@/modules/services/enums'

import { buttonClassName } from '../ui/buttonClassName'
import { Icon } from '../ui/Icon'
import { ChoiceField } from './ChoiceField'
import { CopyButton } from './CopyButton'
import { TextField } from './TextField'

export type EnquiryChannel =
  { kind: 'whatsapp'; number: string } | { kind: 'email'; address: string }

interface EnquiryFormProps {
  artistName: string
  channel: EnquiryChannel
  /** Service category names from the CMS. */
  serviceOptions: string[]
  note: string | null
}

interface SentEnquiry {
  message: string
  href: string
}

const SERVICE_TYPE_OPTIONS = SERVICE_TYPES.map((value) => ({
  value,
  label: SERVICE_TYPE_LABELS[value],
}))

const DEFAULT_VALUES: EnquiryFormValues = {
  name: '',
  service: '',
  serviceType: 'hairAndMakeup',
  eventDate: '',
  readyBy: '',
  location: '',
  people: '1',
  message: '',
}

/**
 * No backend: a valid enquiry becomes a prefilled WhatsApp message (or email), which the
 * visitor sends themselves. Validates on blur, clears errors as they are fixed, and moves focus
 * to the first problem on submit.
 */
export function EnquiryForm({ artistName, channel, serviceOptions, note }: EnquiryFormProps) {
  const [sent, setSent] = useState<SentEnquiry | null>(null)
  const confirmationRef = useRef<HTMLHeadingElement>(null)
  const isWhatsApp = channel.kind === 'whatsapp'

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(EnquiryFormSchema),
    mode: 'onTouched',
    defaultValues: DEFAULT_VALUES,
  })

  // Move focus to the confirmation so screen reader users hear what happened.
  useEffect(() => {
    if (sent) confirmationRef.current?.focus()
  }, [sent])

  const send = (values: EnquiryFormValues) => {
    const message = composeEnquiry(values, artistName)
    // Still inside the submit gesture, so browsers allow the new tab.
    if (channel.kind === 'whatsapp') {
      const href = whatsappHref(channel.number, message)
      window.open(href, '_blank', 'noopener,noreferrer')
      setSent({ message, href })
    } else {
      const href = mailtoHref(channel.address, `Enquiry from ${values.name}`, message)
      window.location.assign(href)
      setSent({ message, href })
    }
  }

  const startOver = () => {
    reset(DEFAULT_VALUES)
    setSent(null)
  }

  if (sent) {
    return (
      <div className="flex min-w-0 flex-[999_1_32.5rem] flex-col items-start gap-5 border border-line bg-card p-6 sm:p-8">
        <h2 ref={confirmationRef} tabIndex={-1} className="font-serif text-h3 font-medium">
          Your message is ready
        </h2>
        <p className="max-w-150 text-lead font-light text-soft">
          {isWhatsApp
            ? 'WhatsApp should have opened with your enquiry written out. Press send there and I will reply personally.'
            : 'Your email app should have opened with your enquiry written out. Press send there and I will reply personally.'}
        </p>
        <p className="text-sm text-muted">Nothing opened? Use one of these instead:</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={sent.href}
            {...(isWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={buttonClassName('primary', 'sm')}
          >
            {isWhatsApp ? 'Open WhatsApp' : 'Open my email app'}
          </a>
          <CopyButton text={sent.message} />
          <button type="button" onClick={startOver} className={buttonClassName('outline', 'sm')}>
            Start a new enquiry
          </button>
        </div>
        <pre className="w-full overflow-x-auto bg-bg p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-soft">
          {sent.message}
        </pre>
      </div>
    )
  }

  const choices = [...serviceOptions, NOT_SURE_OPTION].map((value) => ({ value, label: value }))

  return (
    <form
      noValidate
      onSubmit={handleSubmit(send)}
      aria-labelledby="enquiry-heading"
      className="grid min-w-0 flex-[999_1_32.5rem] grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-7"
    >
      <div className="sm:col-span-2">
        <h2 id="enquiry-heading" className="font-serif text-h3 font-medium">
          Tell me about your day
        </h2>
        <p className="mt-1 text-sm text-muted">
          Fields marked <span className="text-accent">*</span> are required.
        </p>
      </div>

      <TextField
        id="enquiry-name"
        label="Your name"
        required
        autoComplete="name"
        enterKeyHint="next"
        registration={register('name')}
        error={errors.name?.message}
      />
      <TextField
        id="enquiry-date"
        label="Event date"
        type="date"
        required
        registration={register('eventDate')}
        error={errors.eventDate?.message}
      />
      <TextField
        id="enquiry-ready-by"
        label="Ready-by time"
        type="time"
        hint="When you need to be finished."
        registration={register('readyBy')}
        error={errors.readyBy?.message}
      />
      <TextField
        id="enquiry-people"
        label="People needing hair or makeup"
        inputMode="numeric"
        autoComplete="off"
        required
        registration={register('people')}
        error={errors.people?.message}
      />

      <ChoiceField
        id="enquiry-service"
        legend="Service"
        options={choices}
        required
        registration={register('service')}
        error={errors.service?.message}
        className="sm:col-span-2"
      />
      <ChoiceField
        id="enquiry-service-type"
        legend="Looking for"
        options={SERVICE_TYPE_OPTIONS}
        required
        registration={register('serviceType')}
        error={errors.serviceType?.message}
        className="sm:col-span-2"
      />

      <TextField
        id="enquiry-location"
        label="Where are you getting ready?"
        hint="Suburb, hotel or venue."
        autoComplete="off"
        registration={register('location')}
        error={errors.location?.message}
        className="sm:col-span-2"
      />
      <TextField
        id="enquiry-message"
        label="Tell me about the look"
        hint="Your outfit, hair length, skin type, inspiration photos."
        multiline
        registration={register('message')}
        error={errors.message?.message}
        className="sm:col-span-2"
      />

      <div className="mt-2 flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          {note && <p className="text-sm tracking-[0.03em] text-muted">{note}</p>}
          <p className="text-sm text-muted">
            {isWhatsApp
              ? 'Opens WhatsApp with your enquiry written out. Nothing is sent until you press send there.'
              : 'Opens your email app with your enquiry written out. Nothing is sent until you press send there.'}
          </p>
        </div>
        <button type="submit" className={buttonClassName('primary', 'md', 'w-full sm:w-auto')}>
          <Icon name={isWhatsApp ? 'chat' : 'mail'} />
          {isWhatsApp ? 'Send on WhatsApp' : 'Send by email'}
        </button>
      </div>
    </form>
  )
}
