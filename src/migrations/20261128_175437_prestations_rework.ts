import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-vercel-postgres'

import type { Page } from '@/payload-types'

import { prestationsPageData } from '../endpoints/seed/prestations'

// Rewrites the whole Prestations page from the seed data, unless the page has an unpublished
// draft, so that a draft set in the admin stays as it is.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Checking for pages with SQL rather than Payload keeps this migration working on a new site
  // after later schema changes
  const { rows } = await db.execute(sql`select 1 from pages limit 1`)
  if (rows.length === 0) return

  const findPage = async (slug: string): Promise<Page | undefined> =>
    (
      await payload.find({
        collection: 'pages',
        depth: 0,
        draft: true,
        limit: 1,
        req,
        where: { slug: { equals: slug } },
      })
    ).docs[0]

  const [prestations, contact, faq, effetRase, densification, camouflage] = await Promise.all(
    [
      'prestations',
      'contact',
      'faq',
      'effet-rase',
      'densification-capillaire',
      'camouflage-de-cicatrices',
    ].map(findPage),
  )
  if (!prestations || !contact) return
  if (prestations._status !== 'published') {
    payload.logger.warn(
      'The Prestations page has an unpublished draft, so it keeps its content. Publish or discard the draft, then rename this migration so that the next deploy rebuilds the page.',
    )
    return
  }

  await payload.update({
    collection: 'pages',
    id: prestations.id,
    data: prestationsPageData({
      contact,
      faq,
      services: { effetRase, densification, camouflage },
    }),
    depth: 0,
    req,
    // Migrations run before the build, which renders the new page anyway
    context: { disableRevalidate: true },
  })
}

// The previous page stays in the page's version history
export async function down(_args: MigrateDownArgs): Promise<void> {}
