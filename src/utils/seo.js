import { business } from '../data/business'

export function setPageMeta({ title, description, path = '' }) {
  const fullTitle = title
    ? `${title} | ${business.name} – Exide Care Thaltej`
    : `${business.fullName} | Thaltej, Ahmedabad`

  const desc =
    description ||
    `Exide Care battery showroom in Thaltej, Ahmedabad. Automotive, inverter, solar and commercial Exide batteries at Maruti Nandan Auto Sale.`

  document.title = fullTitle

  upsertMeta('name', 'description', desc)
  upsertMeta('property', 'og:title', fullTitle)
  upsertMeta('property', 'og:description', desc)
  upsertMeta('property', 'og:type', 'website')
  upsertMeta('property', 'og:locale', 'en_IN')
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', fullTitle)
  upsertMeta('name', 'twitter:description', desc)

  const canonical = path
    ? `${window.location.origin}${path}`
    : window.location.href
  upsertLink('canonical', canonical)
}

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function getLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoPartsStore',
    name: business.listingName || business.fullName,
    alternateName: business.fullName,
    description: business.description,
    telephone: business.phone,
    email: business.email,
    url: typeof window !== 'undefined' ? window.location.origin : undefined,
    sameAs: [business.googleShareUrl, business.exideCareUrl].filter(Boolean),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${business.address.line1}, ${business.address.line2}`,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.pincode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.coordinates.lat,
      longitude: business.coordinates.lng,
    },
    aggregateRating: business.googleRating
      ? {
          '@type': 'AggregateRating',
          ratingValue: business.googleRating.value,
          reviewCount: business.googleRating.reviewCount,
          bestRating: business.googleRating.bestRating,
        }
      : undefined,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '10:00',
        closes: '20:00',
      },
    ],
    brand: {
      '@type': 'Brand',
      name: 'Exide',
    },
    paymentAccepted: business.paymentMethods.join(', '),
  }
}
