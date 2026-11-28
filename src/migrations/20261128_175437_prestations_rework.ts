import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-vercel-postgres'

import { prestationsPageData } from '../endpoints/seed/prestations'

// Rebuilds the Prestations page from the seed data: the services drawn in dots with their prices,
// the steps, the questions to ask before choosing, and the band that asks for photos. It rewrites
// the whole page unless the page has an unpublished draft, so that a draft set in the admin stays
// as it is.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Checking for pages with SQL rather than Payload keeps this migration working on a new site
  // after later schema changes
  const { rows } = await db.execute(sql`select 1 from pages limit 1`)
  if (rows.length === 0) return

  // The latest version of each page, a draft when one is newer than the published page
  const findPage = async (slug: string) =>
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
  // The page saves a draft while it is edited, so a change left unpublished blocks the rewrite
  if (prestations._status !== 'published') {
    payload.logger.warn('The Prestations page has an unpublished draft: it keeps its content')
    return
  }

  await payload.update({
    collection: 'pages',
    id: prestations.id,
    data: prestationsPageData({
      contact,
      faq,
      services:
        effetRase && densification && camouflage
          ? { effetRase, densification, camouflage }
          : undefined,
    }),
    depth: 0,
    req,
    // Migrations run before the build, which renders the new page anyway
    context: { disableRevalidate: true },
  })
}

// The previous page stays in the page's version history
export async function down(_args: MigrateDownArgs): Promise<void> {}
