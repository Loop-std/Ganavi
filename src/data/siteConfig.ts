import { brand } from '@/data/brand.ts'

/**
 * Boutique contact details.
 *
 * PLACEHOLDER: leave every field empty until Ganavi confirms it.
 * Do not invent a telephone, WhatsApp number, inbox, Instagram profile,
 * street address, or opening hours.
 */
export const siteConfig = {
  /** Displayed boutique telephone. */
  phone: '' as string,
  /**
   * WhatsApp digits only, with the country code and no plus sign.
   * Empty sends the WhatsApp buttons to the custom enquiry page.
   */
  whatsappNumber: '' as string,
  email: '' as string,
  /** Full profile URL, including https://. */
  instagram: '' as string,
  address: '' as string,
  openingHours: '' as string,
}

/** Identity plus contact, for the header, footer, and contact page. */
export const site = {
  name: brand.name,
  descriptor: brand.descriptor,
  philosophy: brand.philosophy,
  description: brand.description,
  telephone: siteConfig.phone,
  whatsappNumber: siteConfig.whatsappNumber,
  email: siteConfig.email,
  instagram: siteConfig.instagram,
  address: siteConfig.address,
  hours: siteConfig.openingHours,
}

export function whatsappHref(message: string) {
  if (!siteConfig.whatsappNumber) return null
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}
