import { isSupabaseConfigured, supabase } from '../lib/supabase'

const HERO_IMAGES_BUCKET = 'hero-images'

/**
 * Resolves a public URL for an approved image inside the `hero-images` bucket.
 * Returns `null` when Supabase is not configured or `storagePath` is empty.
 */
export function getPublicHeroImageUrl(storagePath) {
  if (!isSupabaseConfigured || !supabase || !storagePath) {
    return null
  }
  const { data } = supabase.storage
    .from(HERO_IMAGES_BUCKET)
    .getPublicUrl(storagePath)

  return data?.publicUrl ?? null
}

/**
 * Maps a PostgreSQL row from `public.heroes` (with optional joined `hero_images`
 * and `sources`) into the view model consumed by HeroCard and HeroDetailPage.
 */
export function mapHeroRowToViewModel(row) {
  if (!row) {
    return null
  }

  const images = Array.isArray(row.hero_images)
    ? [...row.hero_images].sort((a, b) => {
        if (a.is_primary !== b.is_primary) return a.is_primary ? -1 : 1
        return (a.display_order ?? 0) - (b.display_order ?? 0)
      })
    : []

  const primaryImage = images[0] ?? null
  const sources = Array.isArray(row.sources) ? row.sources : []

  return {
    id: row.id,
    slug: row.slug,
    referenceCode: row.slug.toUpperCase(),
    category: row.category,
    period: row.historical_period,
    featured: Boolean(row.is_featured),
    isPlaceholder: false,
    verified: row.publication_status === 'published',
    imageUrl: primaryImage ? getPublicHeroImageUrl(primaryImage.storage_path) : null,
    imageAttribution: primaryImage
      ? {
          attribution: primaryImage.attribution,
          licenseInformation: primaryImage.license_information,
          altText: {
            en: primaryImage.alt_text_en,
            om: primaryImage.alt_text_om ?? primaryImage.alt_text_en,
          },
        }
      : null,
    images,
    name: {
      en: row.name_en,
      om: row.name_om ?? row.name_en,
    },
    shortDescription: {
      en: row.short_description_en ?? '',
      om: row.short_description_om ?? row.short_description_en ?? '',
    },
    periodLabel: row.dates_label ?? null,
    biography:
      row.biography_en || row.biography_om
        ? {
            en: row.biography_en ?? '',
            om: row.biography_om ?? row.biography_en ?? '',
          }
        : null,
    achievements: [],
    sources: sources.map((source) => ({
      id: source.id,
      title: source.title,
      author: source.author ?? null,
      publicationYear: source.publication_year ?? null,
      sourceUrl: source.source_url ?? null,
      sourceType: source.source_type,
    })),
  }
}

/**
 * Fetches published heroes from Supabase.
 * Safe when unconfigured: returns `{ data: null, error: null, configured: false }`
 * so the frontend can continue showing clearly labeled placeholder content.
 */
export async function fetchPublishedHeroes() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: null, configured: false }
  }

  try {
    const { data, error } = await supabase
      .from('heroes')
      .select(
        `
        id,
        slug,
        name_en,
        name_om,
        short_description_en,
        short_description_om,
        biography_en,
        biography_om,
        historical_period,
        dates_label,
        category,
        publication_status,
        is_featured,
        created_at,
        updated_at,
        hero_images (
          id,
          storage_path,
          attribution,
          license_information,
          alt_text_en,
          alt_text_om,
          is_primary,
          display_order
        ),
        sources (
          id,
          title,
          author,
          publication_year,
          source_url,
          source_type
        )
      `
      )
      .eq('publication_status', 'published')
      .order('created_at', { ascending: false })

    if (error) {
      return {
        data: null,
        error: {
          message: error.message,
          code: error.code ?? 'SUPABASE_QUERY_ERROR',
        },
        configured: true,
      }
    }

    return {
      data: (data ?? []).map(mapHeroRowToViewModel),
      error: null,
      configured: true,
    }
  } catch (err) {
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : 'Unexpected error while loading heroes from Supabase.',
        code: 'NETWORK_OR_UNKNOWN_ERROR',
      },
      configured: true,
    }
  }
}

/**
 * Fetches a single published hero by slug from Supabase.
 */
export async function fetchPublishedHeroBySlug(slug) {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: null, configured: false }
  }

  if (!slug || typeof slug !== 'string') {
    return {
      data: null,
      error: { message: 'A valid hero slug is required.', code: 'INVALID_SLUG' },
      configured: true,
    }
  }

  try {
    const { data, error } = await supabase
      .from('heroes')
      .select(
        `
        id,
        slug,
        name_en,
        name_om,
        short_description_en,
        short_description_om,
        biography_en,
        biography_om,
        historical_period,
        dates_label,
        category,
        publication_status,
        is_featured,
        created_at,
        updated_at,
        hero_images (
          id,
          storage_path,
          attribution,
          license_information,
          alt_text_en,
          alt_text_om,
          is_primary,
          display_order
        ),
        sources (
          id,
          title,
          author,
          publication_year,
          source_url,
          source_type
        )
      `
      )
      .eq('slug', slug)
      .eq('publication_status', 'published')
      .maybeSingle()

    if (error) {
      return {
        data: null,
        error: {
          message: error.message,
          code: error.code ?? 'SUPABASE_QUERY_ERROR',
        },
        configured: true,
      }
    }

    return {
      data: data ? mapHeroRowToViewModel(data) : null,
      error: null,
      configured: true,
    }
  } catch (err) {
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : 'Unexpected error while loading hero record from Supabase.',
        code: 'NETWORK_OR_UNKNOWN_ERROR',
      },
      configured: true,
    }
  }
}
