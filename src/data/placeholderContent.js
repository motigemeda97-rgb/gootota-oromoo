/**
 * Archive taxonomy and clearly labeled placeholder entries.
 *
 * IMPORTANT:
 * - No fictional biographies, invented historical names, fake dates, or unverified claims exist here.
 * - Every record below has `isPlaceholder: true` and `verified: false` strictly to support
 *   layout, search, filtering, and detail-route testing until verified Supabase records are added.
 * - Category and period tags on placeholder entries designate the archival slot's intended
 *   classification—they do NOT describe a real individual.
 */

export const HERO_CATEGORIES = [
  'leadership',
  'scholarship',
  'arts-literature',
  'civic-heritage',
]

export const HISTORICAL_PERIODS = [
  'early-era',
  '19th-century',
  'early-20th-century',
  'late-20th-century',
  'contemporary',
]

export const PLACEHOLDER_HERO_RECORDS = [
  {
    id: 'slot-01',
    slug: 'archive-slot-01',
    slotNumber: '01',
    referenceCode: 'GO-ARCHIVE-001',
    category: 'leadership',
    period: '19th-century',
    featured: true,
    isPlaceholder: true,
    verified: false,
    imageUrl: null,
    name: {
      en: 'Archive Slot 01',
      om: 'Bakka Galmee 01',
    },
    shortDescription: {
      en: 'Reserved archival record awaiting verified historical biography, portrait, and cited primary sources.',
      om: 'Galmee seenaa eegame kan seena-jireenya, suuraafi madda ragaa mirkanaa’e eegaa jiru.',
    },
    periodLabel: null,
    biography: null,
    achievements: [],
    sources: [],
  },
  {
    id: 'slot-02',
    slug: 'archive-slot-02',
    slotNumber: '02',
    referenceCode: 'GO-ARCHIVE-002',
    category: 'scholarship',
    period: 'early-20th-century',
    featured: true,
    isPlaceholder: true,
    verified: false,
    imageUrl: null,
    name: {
      en: 'Archive Slot 02',
      om: 'Bakka Galmee 02',
    },
    shortDescription: {
      en: 'Reserved archival record designated for verified scholarly and educational contributions.',
      om: 'Galmee seenaa eegame kan gumaacha barnootaafi qorannoo mirkanaa’eef ramadame.',
    },
    periodLabel: null,
    biography: null,
    achievements: [],
    sources: [],
  },
  {
    id: 'slot-03',
    slug: 'archive-slot-03',
    slotNumber: '03',
    referenceCode: 'GO-ARCHIVE-003',
    category: 'arts-literature',
    period: 'late-20th-century',
    featured: true,
    isPlaceholder: true,
    verified: false,
    imageUrl: null,
    name: {
      en: 'Archive Slot 03',
      om: 'Bakka Galmee 03',
    },
    shortDescription: {
      en: 'Reserved archival record designated for verified literary, artistic, or oral-history heritage.',
      om: 'Galmee seenaa eegame kan og-barruu, aartii ykn seenaa afoolaa mirkanaa’eef ramadame.',
    },
    periodLabel: null,
    biography: null,
    achievements: [],
    sources: [],
  },
  {
    id: 'slot-04',
    slug: 'archive-slot-04',
    slotNumber: '04',
    referenceCode: 'GO-ARCHIVE-004',
    category: 'civic-heritage',
    period: 'early-era',
    featured: false,
    isPlaceholder: true,
    verified: false,
    imageUrl: null,
    name: {
      en: 'Archive Slot 04',
      om: 'Bakka Galmee 04',
    },
    shortDescription: {
      en: 'Reserved archival record awaiting documented civic, governance, or community-heritage context.',
      om: 'Galmee seenaa eegame kan haala bulchiinsaa, hawaasummaa ykn dhaala aadaa mirkanaa’e eegaa jiru.',
    },
    periodLabel: null,
    biography: null,
    achievements: [],
    sources: [],
  },
  {
    id: 'slot-05',
    slug: 'archive-slot-05',
    slotNumber: '05',
    referenceCode: 'GO-ARCHIVE-005',
    category: 'leadership',
    period: 'early-20th-century',
    featured: false,
    isPlaceholder: true,
    verified: false,
    imageUrl: null,
    name: {
      en: 'Archive Slot 05',
      om: 'Bakka Galmee 05',
    },
    shortDescription: {
      en: 'Reserved archival record awaiting editorial review and verified biographical documentation.',
      om: 'Galmee seenaa eegame kan gulaallii seenaafi ragaa seena-jireenyaa mirkanaa’e eegaa jiru.',
    },
    periodLabel: null,
    biography: null,
    achievements: [],
    sources: [],
  },
  {
    id: 'slot-06',
    slug: 'archive-slot-06',
    slotNumber: '06',
    referenceCode: 'GO-ARCHIVE-006',
    category: 'scholarship',
    period: 'contemporary',
    featured: false,
    isPlaceholder: true,
    verified: false,
    imageUrl: null,
    name: {
      en: 'Archive Slot 06',
      om: 'Bakka Galmee 06',
    },
    shortDescription: {
      en: 'Reserved archival record prepared for verified contemporary historical documentation.',
      om: 'Galmee seenaa eegame kan ragaa seenaa yeroo ammaa mirkanaa’eef qophaa’e.',
    },
    periodLabel: null,
    biography: null,
    achievements: [],
    sources: [],
  },
]

export const PLACEHOLDER_FEATURED_SLOTS = PLACEHOLDER_HERO_RECORDS.filter(
  (record) => record.featured
)

export function getHeroBySlug(slug) {
  return PLACEHOLDER_HERO_RECORDS.find((record) => record.slug === slug) ?? null
}
