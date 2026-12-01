import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { enquirySchema, garmentOptions, occasionOptions } from './enquirySchema.ts'
import type { EnquiryValues } from './enquirySchema.ts'
import { FileField } from './FileField.tsx'
import { SelectField } from './SelectField.tsx'
import { TextField } from './TextField.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'

type Props = {
  reference?: string
  garment?: string
}

function attachedName(value: unknown) {
  if (!value || typeof value !== 'object' || !('length' in value)) return null
  const list = value as FileList
  return list.length > 0 ? list[0].name : null
}

export function EnquiryForm({ reference = '', garment = '' }: Props) {
  const [ready, setReady] = useState(false)
  const noteRef = useRef<HTMLDivElement>(null)
  const form = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      garment,
      occasion: '',
      preferredDate: '',
      reference,
      fabric: '',
      message: '',
    },
  })

  useEffect(() => {
    if (!ready) return
    noteRef.current?.focus({ preventScroll: true })
    noteRef.current?.scrollIntoView({ block: 'start' })
  }, [ready])

  if (ready) {
    const values = form.getValues()
    const savedName = attachedName(values.inspiration)
    return (
      <div ref={noteRef} tabIndex={-1} className="scroll-mt-32 border-t border-espresso/15 pt-8">
        <p className="font-display text-4xl leading-none text-espresso">The note is ready.</p>
        <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-espresso/75">
          Nothing has been sent. This form stays in the browser until the atelier desk is
          connected. Measurements were not part of the note.
        </p>
        <dl className="mt-7 grid gap-3 border-y border-gold/40 py-5 text-sm">
          <div><dt className="atelier-kicker">Garment</dt><dd>{garmentOptions.find((option) => option.value === values.garment)?.label ?? values.garment}</dd></div>
          <div><dt className="atelier-kicker">Preferred date (not confirmed)</dt><dd>{values.preferredDate}</dd></div>
          {values.reference && <div><dt className="atelier-kicker">Design reference</dt><dd>{values.reference}</dd></div>}
          <div><dt className="atelier-kicker">Your brief</dt><dd className="whitespace-pre-wrap break-words">{values.message}</dd></div>
        </dl>
        {savedName ? (
          <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-espresso/70">
            The image “{savedName}” remains on this device. It has not been uploaded.
          </p>
        ) : null}
        <div className="mt-8">
          <SecondaryButton
            type="button"
            onClick={() => {
              form.reset()
              setReady(false)
            }}
          >
            Start a new note
          </SecondaryButton>
        </div>
      </div>
    )
  }

  return (
    <form
      className="grid gap-8"
      noValidate
      onSubmit={form.handleSubmit(() => {
        setReady(true)
      })}
    >
      <TextField
        label="Full name"
        autoComplete="name"
        registration={form.register('name')}
        error={form.formState.errors.name?.message}
      />
      <TextField
        label="Phone number"
        type="tel"
        autoComplete="tel"
        registration={form.register('phone')}
        error={form.formState.errors.phone?.message}
      />
      <TextField
        label="Email address"
        type="email"
        autoComplete="email"
        registration={form.register('email')}
        error={form.formState.errors.email?.message}
      />
      <SelectField
        label="Garment type"
        registration={form.register('garment')}
        options={garmentOptions}
        error={form.formState.errors.garment?.message}
      />
      <SelectField
        label="Occasion"
        registration={form.register('occasion')}
        options={occasionOptions}
        error={form.formState.errors.occasion?.message}
      />
      <TextField
        label="Preferred completion date"
        type="date"
        registration={form.register('preferredDate')}
        error={form.formState.errors.preferredDate?.message}
        hint="A preference for the conversation. Not a confirmed completion date."
      />
      <TextField
        label="Design reference"
        registration={form.register('reference')}
        error={form.formState.errors.reference?.message}
        hint="Optional. For example, GNV-001."
      />
      <FileField
        label="Inspiration image"
        registration={form.register('inspiration')}
        error={form.formState.errors.inspiration?.message as string | undefined}
        hint="Optional. JPEG, PNG or WebP, under 8 MB. The file is not uploaded."
      />
      <TextField
        label="Fabric or embroidery"
        multiline
        rows={3}
        registration={form.register('fabric')}
        error={form.formState.errors.fabric?.message}
        hint="Optional. Cloth, colour, zardozi, kantha, or anything you already know."
      />
      <TextField
        label="Additional message"
        multiline
        registration={form.register('message')}
        error={form.formState.errors.message?.message}
      />
      <div>
        <PrimaryButton type="submit">Prepare the enquiry</PrimaryButton>
      </div>
    </form>
  )
}
