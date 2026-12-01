import { Link } from 'react-router-dom'
import exideCareLogo from '../../assets/images/exide-care-logo.png'
import { business } from '../../data/business'
import './BrandLogo.css'

export default function BrandLogo({
  to = '/',
  showText = true,
  compact = false,
  className = '',
  asLink = true,
}) {
  const content = (
    <>
      <img
        src={exideCareLogo}
        alt="Exide Care"
        className={`brand-logo__img ${compact ? 'brand-logo__img--compact' : ''}`}
        width={160}
        height={48}
        decoding="async"
      />
      {showText && (
        <span className="brand-logo__text">
          <span className="brand-logo__name">{business.name}</span>
          <span className="brand-logo__sub">Exide Care · Thaltej</span>
        </span>
      )}
    </>
  )

  if (!asLink) {
    return <div className={`brand-logo ${className}`}>{content}</div>
  }

  return (
    <Link
      to={to}
      className={`brand-logo ${className}`}
      aria-label={`${business.name} home`}
    >
      {content}
    </Link>
  )
}
