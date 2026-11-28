import type { Page } from '@/payload-types'

import { externalLink, INSTAGRAM_MESSAGE_URL, pageLink, WHATSAPP_URL } from './links'
import { heading, paragraph, richText } from './richText'

// Sections that the home page and Prestations share

// From the first photos to the healed result
export const projectSteps = {
  blockType: 'steps' as const,
  heading: 'De vos photos au résultat cicatrisé.',
  items: [
    {
      label: 'Aujourd’hui',
      title: 'Vous m’envoyez quelques photos',
      text: 'Sur WhatsApp ou Instagram. J’étudie votre situation et je vous donne un premier avis.',
    },
    {
      label: 'Au studio',
      title: 'Je prépare votre projet',
      text: 'La forme du crâne, les cheveux encore présents, leur densité, la ligne frontale.',
    },
    {
      label: 'Trois séances',
      title: 'La densité se construit',
      text: 'Espacées d’environ 10 à 14 jours, plutôt qu’un résultat très marqué dès le départ.',
    },
    {
      label: 'Après cicatrisation',
      title: 'Les ajustements',
      text: 'Je regarde comment les pigments ont évolué et j’ajuste si nécessaire.',
    },
  ],
}

// The green band that ends the page and asks for photos, WhatsApp first
export const sendPhotosBand = (contact: Page) => ({
  blockType: 'cta' as const,
  style: 'band' as const,
  richText: richText(
    heading('Envoyez-moi quelques photos.', 'h2'),
    paragraph(
      'Chaque cuir chevelu et chaque projet sont différents. J’étudie votre situation et je vous donne un premier avis.',
    ),
  ),
  links: [
    externalLink(WHATSAPP_URL, 'WhatsApp'),
    externalLink(INSTAGRAM_MESSAGE_URL, 'Instagram', 'outline'),
    pageLink(contact, 'Me contacter', 'outline'),
  ],
})
