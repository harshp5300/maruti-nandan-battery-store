import { Star, ExternalLink } from 'lucide-react'
import { business } from '../../data/business'
import Reveal from '../animations/Reveal'
import './GoogleReviews.css'

export default function GoogleReviews() {
  const { googleRating, googleShareUrl, listingName } = business

  return (
    <section className="google-reviews section-sm">
      <div className="container">
        <Reveal className="google-reviews__panel">
          <div className="google-reviews__rating">
            <div className="google-reviews__score">
              <strong>{googleRating.value.toFixed(1)}</strong>
              <div className="google-reviews__stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
            </div>
            <p>
              Based on {googleRating.reviewCount}+ Google reviews for{' '}
              <strong>{listingName}</strong>
            </p>
          </div>
          <div className="google-reviews__copy">
            <p className="section-eyebrow">Google reviews</p>
            <h2>Customers rate us 5.0 in Thaltej</h2>
            <p>
              Check recent Google reviews, then get directions to the showroom
              near Sal Hospital, Surdhara Circle.
            </p>
            <a
              href={googleShareUrl}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Maps
              <ExternalLink size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
