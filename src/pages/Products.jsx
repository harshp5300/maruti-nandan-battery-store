import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/products/ProductCard'
import CustomSelect from '../components/common/CustomSelect'
import Reveal from '../components/animations/Reveal'
import { products } from '../data/products'
import { categories } from '../data/categories'
import { usePageMeta } from '../hooks/usePageMeta'
import './Products.css'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
  { value: 'price-asc', label: 'MRP: Low to High' },
  { value: 'price-desc', label: 'MRP: High to Low' },
  { value: 'capacity-asc', label: 'Capacity: Low to High' },
  { value: 'capacity-desc', label: 'Capacity: High to Low' },
]

const VEHICLE_TYPE_LABELS = {
  car: 'Car',
  suv: 'SUV / MUV',
  'two-wheeler': 'Two-wheeler',
  'three-wheeler': 'Three-wheeler',
  commercial: 'Commercial',
  tractor: 'Tractor',
  home: 'Home / Inverter',
  genset: 'Genset',
}

const VEHICLE_TYPE_ORDER = [
  'car',
  'suv',
  'two-wheeler',
  'three-wheeler',
  'commercial',
  'tractor',
  'home',
  'genset',
]

function matchesBaseFilters(product, { search, category, vehicleType }) {
  if (search.trim()) {
    const q = search.trim().toLowerCase()
    const haystack = [
      product.name,
      product.series,
      product.modelCode,
      product.category,
      product.shortDescription,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    if (!haystack.includes(q)) return false
  }

  if (category && product.category !== category) return false
  if (vehicleType && !product.vehicleTypes?.includes(vehicleType)) return false
  return true
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const categoryFromUrl = params.get('category') || ''
  const seriesFromUrl = params.get('series') || ''
  const searchFromUrl = params.get('q') || ''

  const [search, setSearch] = useState(searchFromUrl)
  const [category, setCategory] = useState(categoryFromUrl)
  const [vehicleType, setVehicleType] = useState('')
  const [series, setSeries] = useState(seriesFromUrl)
  const [capacity, setCapacity] = useState('')
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    setCategory(categoryFromUrl)
  }, [categoryFromUrl])

  useEffect(() => {
    if (seriesFromUrl) setSeries(seriesFromUrl)
  }, [seriesFromUrl])

  useEffect(() => {
    if (searchFromUrl) setSearch(searchFromUrl)
  }, [searchFromUrl])

  usePageMeta({
    title: 'Exide Battery Products',
    description:
      'Browse Exide car, bike, SUV, commercial, inverter and solar batteries at Maruti Nandan Auto Sale, Thaltej Ahmedabad.',
    path: '/products',
  })

  const categoryOptions = useMemo(() => {
    const counts = new Map()
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) || 0) + 1)
    }
    return categories
      .filter((c) => counts.has(c.id))
      .map((c) => ({
        value: c.id,
        label: c.name,
        count: counts.get(c.id),
      }))
  }, [])

  const scopedForVehicle = useMemo(
    () =>
      products.filter((product) =>
        matchesBaseFilters(product, { search, category, vehicleType: '' }),
      ),
    [search, category],
  )

  const vehicleTypeOptions = useMemo(() => {
    const counts = new Map()
    for (const product of scopedForVehicle) {
      for (const type of product.vehicleTypes || []) {
        counts.set(type, (counts.get(type) || 0) + 1)
      }
    }
    return VEHICLE_TYPE_ORDER.filter((value) => counts.has(value)).map((value) => ({
      value,
      label: VEHICLE_TYPE_LABELS[value] || value,
      count: counts.get(value),
    }))
  }, [scopedForVehicle])

  const scopedForSeries = useMemo(
    () =>
      products.filter((product) =>
        matchesBaseFilters(product, { search, category, vehicleType }),
      ),
    [search, category, vehicleType],
  )

  const seriesOptions = useMemo(() => {
    const counts = new Map()
    for (const product of scopedForSeries) {
      counts.set(product.series, (counts.get(product.series) || 0) + 1)
    }
    return [...counts.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([value, count]) => ({
        value,
        label: value.startsWith('Exide') ? value : `Exide ${value}`,
        count,
      }))
  }, [scopedForSeries])

  const scopedForCapacity = useMemo(
    () =>
      scopedForSeries.filter((product) => !series || product.series === series),
    [scopedForSeries, series],
  )

  const capacityOptions = useMemo(() => {
    const counts = new Map()
    for (const product of scopedForCapacity) {
      if (product.capacityAh == null) continue
      counts.set(product.capacityAh, (counts.get(product.capacityAh) || 0) + 1)
    }
    return [...counts.keys()]
      .sort((a, b) => a - b)
      .map((value) => ({
        value: String(value),
        label: `${value} Ah`,
        count: counts.get(value),
      }))
  }, [scopedForCapacity])

  // Keep child filters valid when parent filters change
  useEffect(() => {
    if (vehicleType && !vehicleTypeOptions.some((o) => o.value === vehicleType)) {
      setVehicleType('')
    }
  }, [vehicleType, vehicleTypeOptions])

  useEffect(() => {
    if (series && !seriesOptions.some((o) => o.value === series)) {
      setSeries('')
    }
  }, [series, seriesOptions])

  useEffect(() => {
    if (capacity && !capacityOptions.some((o) => o.value === capacity)) {
      setCapacity('')
    }
  }, [capacity, capacityOptions])

  const filtered = useMemo(() => {
    let list = products.filter((product) =>
      matchesBaseFilters(product, { search, category, vehicleType }),
    )

    if (series) {
      list = list.filter((p) => p.series === series)
    }

    if (capacity) {
      const ah = Number(capacity)
      list = list.filter((p) => p.capacityAh === ah)
    }

    list = [...list]

    if (sort === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sort === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name))
    } else if (sort === 'price-asc') {
      list.sort((a, b) => (a.mrp ?? Infinity) - (b.mrp ?? Infinity))
    } else if (sort === 'price-desc') {
      list.sort((a, b) => (b.mrp ?? -Infinity) - (a.mrp ?? -Infinity))
    } else if (sort === 'capacity-asc') {
      list.sort((a, b) => (a.capacityAh ?? Infinity) - (b.capacityAh ?? Infinity))
    } else if (sort === 'capacity-desc') {
      list.sort((a, b) => (b.capacityAh ?? -Infinity) - (a.capacityAh ?? -Infinity))
    } else {
      list.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name),
      )
    }

    return list
  }, [search, category, vehicleType, series, capacity, sort])

  const syncParams = (nextCategory, nextSeries, nextSearch) => {
    const next = new URLSearchParams()
    if (nextCategory) next.set('category', nextCategory)
    if (nextSeries) next.set('series', nextSeries)
    if (nextSearch.trim()) next.set('q', nextSearch.trim())
    setParams(next)
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('')
    setVehicleType('')
    setSeries('')
    setCapacity('')
    setSort('featured')
    setParams({})
  }

  const hasFilters = Boolean(
    search || category || vehicleType || series || capacity || sort !== 'featured',
  )

  const onCategoryChange = (value) => {
    setCategory(value)
    setVehicleType('')
    setSeries('')
    setCapacity('')
    syncParams(value, '', search)
  }

  const onVehicleTypeChange = (value) => {
    setVehicleType(value)
    setSeries('')
    setCapacity('')
  }

  const onSeriesChange = (value) => {
    setSeries(value)
    setCapacity('')
    syncParams(category, value, search)
  }

  const onSearchChange = (value) => {
    setSearch(value)
    syncParams(category, series, value)
  }

  return (
    <div className="page products-page">
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Catalogue</p>
            <h1>Exide batteries we deal in</h1>
            <p>
              Browse Exide Care models with official MRP. For today’s selling
              price and stock, call or WhatsApp the Thaltej showroom.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-sm products-page__content">
        <div className="container products-page__layout">
          <aside className={`products-filters ${filtersOpen ? 'is-open' : ''}`}>
            <div className="products-filters__head">
              <h2>Filters</h2>
              <button type="button" className="products-filters__close" onClick={() => setFiltersOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <label>
              <span>Category</span>
              <CustomSelect
                value={category}
                onChange={onCategoryChange}
                ariaLabel="Category"
                options={[
                  { value: '', label: 'All categories' },
                  ...categoryOptions,
                ]}
              />
            </label>

            <label>
              <span>Vehicle / Application</span>
              <CustomSelect
                value={vehicleType}
                onChange={onVehicleTypeChange}
                ariaLabel="Vehicle or application"
                disabled={vehicleTypeOptions.length === 0}
                options={[
                  { value: '', label: 'All applications' },
                  ...vehicleTypeOptions,
                ]}
              />
            </label>

            <label>
              <span>Product Series</span>
              <CustomSelect
                value={series}
                onChange={onSeriesChange}
                ariaLabel="Product series"
                disabled={seriesOptions.length === 0}
                options={[
                  { value: '', label: 'All series' },
                  ...seriesOptions,
                ]}
              />
            </label>

            <label>
              <span>Capacity / Ah</span>
              <CustomSelect
                value={capacity}
                onChange={setCapacity}
                ariaLabel="Capacity"
                disabled={capacityOptions.length === 0}
                options={[
                  {
                    value: '',
                    label: capacityOptions.length === 0 ? 'No Ah options' : 'All capacities',
                  },
                  ...capacityOptions,
                ]}
              />
            </label>

            <p className="products-filters__price-note">
              MRP is from Exide Care (incl. taxes). Showroom price can differ —
              ask us for current rate and stock.
            </p>

            {hasFilters && (
              <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                Clear Filters
              </button>
            )}
          </aside>

          <div className="products-main">
            <div className="products-toolbar">
              <div className="products-search">
                <Search size={18} />
                <input
                  type="search"
                  placeholder="Search model, series, Ah…"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  aria-label="Search products"
                />
              </div>
              <div className="products-toolbar__right">
                <button
                  type="button"
                  className="btn btn-secondary products-toolbar__filter-btn"
                  onClick={() => setFiltersOpen(true)}
                >
                  <SlidersHorizontal size={16} />
                  Filters
                </button>
                <label className="products-sort">
                  <span className="sr-only">Sort</span>
                  <CustomSelect
                    value={sort}
                    onChange={setSort}
                    ariaLabel="Sort products"
                    options={SORT_OPTIONS}
                    className="products-sort__select"
                  />
                </label>
              </div>
            </div>

            <p className="products-count">
              {`${filtered.length} product${filtered.length === 1 ? '' : 's'}`}
              {category
                ? ` in ${categoryOptions.find((c) => c.value === category)?.label || category}`
                : ''}
              {series ? ` · ${series}` : ''}
            </p>

            {filtered.length === 0 ? (
              <div className="products-empty">
                <h3>No matching batteries</h3>
                <p>Loosen a filter, or clear all and browse the full list again.</p>
                <button type="button" className="btn btn-primary" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid-3">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {filtersOpen && (
        <button
          type="button"
          className="products-filters__backdrop"
          aria-label="Close filters"
          onClick={() => setFiltersOpen(false)}
        />
      )}
    </div>
  )
}
