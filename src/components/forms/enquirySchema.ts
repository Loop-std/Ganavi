import { z } from 'zod'

const garments = ['blouse', 'saree', 'lehenga', 'bridal', 'reimagined', 'occasion', 'express', 'other'] as const
const occasions = ['wedding', 'festive', 'everyday', 'dated', 'undecided'] as const

const imageTypes = ['image/jpeg', 'image/png', 'image/webp']

function chosenFile(value: unknown) {
  if (!value || typeof value !== 'object' || !('length' in value)) return null
  const list = value as FileList
  if (list.length === 0) return null
  return list[0]
}

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please share your full name.').max(80, 'Please use a shorter name.'),
  phone: z
    .string()
    .trim()
    .min(8, 'Please share a phone number we can reach you on.')
    .max(24, 'Please use a shorter phone number.'),
  email: z.string().trim().email('Please share a valid email.').max(120, 'Please use a shorter email.'),
  garment: z.string().refine((value) => (garments as readonly string[]).includes(value), {
    message: 'Please choose a garment type.',
  }),
  occasion: z.string().refine((value) => (occasions as readonly string[]).includes(value), {
    message: 'Please choose an occasion.',
  }),
  preferredDate: z
    .string()
    .min(1, 'Please share a preferred date.')
    .refine((value) => {
      const chosen = new Date(`${value}T00:00:00`)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return !Number.isNaN(chosen.getTime()) && chosen >= today
    }, 'Please choose a date from today onward. This is a preference, not a confirmed completion.'),
  reference: z.string().trim().max(40, 'Please use a shorter reference.'),
  inspiration: z.any().superRefine((value, context) => {
    const file = chosenFile(value)
    if (!file) return
    if (file.size > 8 * 1024 * 1024) {
      context.addIssue({ code: 'custom', message: 'Please use an image under 8 MB.' })
    }
    if (!imageTypes.includes(file.type)) {
      context.addIssue({ code: 'custom', message: 'Please use a JPEG, PNG or WebP image.' })
    }
  }),
  fabric: z.string().trim().max(500, 'Please keep the cloth note under 500 characters.'),
  message: z
    .string()
    .trim()
    .min(12, 'Tell us a little more about the piece.')
    .max(2000, 'Please keep the note under 2000 characters.'),
})

export type EnquiryValues = z.infer<typeof enquirySchema>

export const garmentOptions = [
  { value: '', label: 'Select a garment' },
  { value: 'blouse', label: 'Designer blouse' },
  { value: 'saree', label: 'Saree' },
  { value: 'lehenga', label: 'Lehenga' },
  { value: 'bridal', label: 'Bridal garment' },
  { value: 'reimagined', label: 'Reimagined saree or outfit' },
  { value: 'occasion', label: 'Occasion wear' },
  { value: 'express', label: 'Ganavi Express blouse' },
  { value: 'other', label: 'Something else' },
] as const

export const occasionOptions = [
  { value: '', label: 'Select an occasion' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'festive', label: 'Festive celebration' },
  { value: 'everyday', label: 'Everyday' },
  { value: 'dated', label: 'A date already in the calendar' },
  { value: 'undecided', label: 'Not yet decided' },
] as const
