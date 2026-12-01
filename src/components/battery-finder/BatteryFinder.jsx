import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, RotateCcw } from 'lucide-react'
import { vehicleTree, fuelTypes } from '../../data/vehicles'
import { products } from '../../data/products'
import { categories } from '../../data/categories'
import ProductCard from '../products/ProductCard'
import CustomSelect from '../common/CustomSelect'
import {
  buildWhatsAppUrl,
  vehicleEnquiryMessage,
} from '../../utils/whatsapp'
import './BatteryFinder.css'

export default function BatteryFinder({ compact = false }) {
  const [vehicleType, setVehicleType] = useState('')
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [fuelType, setFuelType] = useState('')

  const selectedType = vehicleTree.find((v) => v.id === vehicleType)
  const selectedBrand = selectedType?.brands.find((b) => b.id === brand)
  const fuelDisabled = !vehicleType || vehicleType === 'home' || vehicleType === 'solar'

  const vehicleOptions = useMemo(
    () => [
      { value: '', label: 'Select type' },
      ...vehicleTree.map((v) => ({ value: v.id, label: v.label })),
    ],
    [],
  )

  const brandOptions = useMemo(
    () => [
      { value: '', label: selectedType ? 'Select brand' : 'Select vehicle type first' },
      ...(selectedType?.brands.map((b) => ({ value: b.id, label: b.label })) || []),
    ],
    [selectedType],
  )

  const modelOptions = useMemo(
    () => [
      { value: '', label: selectedBrand ? 'Select model' : 'Select brand first' },
      ...(selectedBrand?.models.map((m) => ({ value: m, label: m })) || []),
    ],
    [selectedBrand],
  )

  const fuelOptions = useMemo(
    () => [
      { value: '', label: fuelDisabled ? 'Not needed' : 'Select fuel type' },
      ...fuelTypes.map((f) => ({ value: f, label: f })),
    ],
    [fuelDisabled],
  )

  const matches = !selectedType
    ? []
    : products
        .filter((p) => selectedType.productCategories.includes(p.category))
        .slice(0, compact ? 3 : 6)

  const reset = () => {
    setVehicleType('')
    setBrand('')
    setModel('')
    setFuelType('')
  }

  const enquiryHref = buildWhatsAppUrl(
    vehicleEnquiryMessage({
      vehicleType: selectedType?.label,
      brand: selectedBrand?.label,
      model,
      fuelType: fuelType || undefined,
    }),
  )

  return (
    <div className={`finder ${compact ? 'finder--compact' : ''}`}>
      <div className="finder__controls">
        <label>
          <span>Vehicle Type</span>
          <CustomSelect
            value={vehicleType}
            ariaLabel="Vehicle type"
            options={vehicleOptions}
            onChange={(value) => {
              setVehicleType(value)
              setBrand('')
              setModel('')
              setFuelType('')
            }}
          />
        </label>

        <label>
          <span>Brand</span>
          <CustomSelect
            value={brand}
            ariaLabel="Vehicle brand"
            disabled={!selectedType}
            options={brandOptions}
            onChange={(value) => {
              setBrand(value)
              setModel('')
            }}
          />
        </label>

        <label>
          <span>Model</span>
          <CustomSelect
            value={model}
            ariaLabel="Vehicle model"
            disabled={!selectedBrand}
            options={modelOptions}
            onChange={setModel}
          />
        </label>

        <label>
          <span>Fuel Type</span>
          <CustomSelect
            value={fuelType}
            ariaLabel="Fuel type"
            disabled={fuelDisabled}
            options={fuelOptions}
            onChange={setFuelType}
          />
        </label>
      </div>

      <div className="finder__toolbar">
        <p className="finder__note">
          These are category matches only. Confirm size, polarity and fitment
          with the showroom before you buy.
        </p>
        <button type="button" className="finder__reset" onClick={reset}>
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      {!vehicleType && (
        <div className="finder__empty">
          <p>Select a vehicle type to see relevant Exide battery categories.</p>
        </div>
      )}

      {vehicleType && (
        <div className="finder__results">
          <div className="finder__results-head">
            <h3>
              Matching{' '}
              {selectedType.productCategories
                .map((id) => categories.find((c) => c.id === id)?.name)
                .filter(Boolean)
                .join(' / ')}
            </h3>
            <a href={enquiryHref} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} />
              Ask for Exact Fitment
            </a>
          </div>

          {matches.length > 0 ? (
            <div className="finder__grid">
              {matches.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="finder__empty">
              <p>Nothing in the catalogue for this selection yet — WhatsApp us.</p>
              <a href={enquiryHref} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} />
                WhatsApp Us
              </a>
            </div>
          )}

          {compact && (
            <div className="finder__more">
              <Link to="/battery-finder" className="btn btn-secondary">
                Open Full Battery Finder
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
