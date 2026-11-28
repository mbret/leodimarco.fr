import { cleanup, render, screen } from '@testing-library/react'
import React from 'react'
import { afterEach, describe, expect, it } from 'vitest'

import type { Page } from '@/payload-types'

import { ServicesBlock } from '@/blocks/Services/Component'
import { prestationsPageData } from '@/endpoints/seed/prestations'
import { projectSteps, sendPhotosBand } from '@/endpoints/seed/sections'

afterEach(cleanup)

describe('Prestations', () => {
  it('links a service card to its page, under Prestations', () => {
    const page = {
      id: 1,
      slug: 'effet-rase',
      breadcrumbs: [
        { url: '/prestations', label: 'Prestations' },
        { url: '/prestations/effet-rase', label: 'Effet rasé' },
      ],
    } as Page

    render(
      React.createElement(ServicesBlock, {
        blockType: 'services',
        items: [
          {
            id: '1',
            title: 'Effet rasé',
            enableLink: true,
            link: {
              type: 'reference',
              reference: { relationTo: 'pages', value: page },
              label: 'Découvrir l’effet rasé',
            },
          },
        ],
      }),
    )

    expect(screen.getByRole('link', { name: 'Découvrir l’effet rasé' }).getAttribute('href')).toBe(
      '/prestations/effet-rase',
    )
  })
})

describe('Prestations page', () => {
  const page = (id: number, slug: string) => ({ id, slug, title: slug }) as Page
  const contact = page(2, 'contact')
  const faq = page(3, 'faq')
  const services = {
    effetRase: page(5, 'effet-rase'),
    densification: page(6, 'densification-capillaire'),
    camouflage: page(7, 'camouflage-de-cicatrices'),
  }
  const { layout } = prestationsPageData({ contact, faq, services })

  it('draws each service with its price and usual sessions, leading to its page', () => {
    const tiles = layout.find((block) => block.blockType === 'services')

    expect(tiles?.layout).toBe('drawings')
    expect(
      tiles?.items.map(({ illustration, link, price }) => [
        illustration,
        price,
        link?.reference?.value,
      ]),
    ).toEqual([
      ['shaved', 'À partir de 400 € · 3 séances en général', services.effetRase.id],
      ['density', 'À partir de 400 € · 3 séances en général', services.densification.id],
      ['scar', 'À partir de 200 € · 2 séances en général', services.camouflage.id],
    ])
  })

  it('shows the steps of the home page and three questions before choosing, unhighlighted and linked to the FAQ', () => {
    expect(layout).toContainEqual(projectSteps)
    const [questions] = layout.find((block) => block.blockType === 'faq')?.categories ?? []
    expect(questions?.items?.map(({ highlight, question }) => [question, highlight])).toEqual([
      ['Combien de séances faut-il ?', undefined],
      ['Combien de temps dure une séance ?', undefined],
      ['Dans quels cas la tricopigmentation n’est-elle pas adaptée ?', undefined],
    ])
    expect(questions?.link?.reference?.value).toBe(faq.id)
  })

  it('links the questions to the FAQ only once the FAQ page exists', () => {
    const [questions] =
      prestationsPageData({ contact }).layout.find((block) => block.blockType === 'faq')
        ?.categories ?? []

    expect(questions?.enableLink).toBeUndefined()
  })

  it('ends on the green band that asks for photos', () => {
    expect(layout.at(-1)).toEqual(sendPhotosBand(contact))
  })
})
