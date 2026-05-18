import { useState, useMemo } from 'react'
import { useCars } from '../context/CarsContext'
import CarList from '../components/CarList/CarList'
import SearchBar from '../components/SearchBar/SearchBar'
import Header from '../components/Header/Header'
import './Autos.css'

const PRICE_OPTIONS = [
  { label: 'Todos los precios', value: '' },
  { label: 'Hasta USD 50.000', value: '50000' },
  { label: 'Hasta USD 100.000', value: '100000' },
  { label: 'Hasta USD 150.000', value: '150000' },
  { label: 'Más de USD 150.000', value: '150001' },
]

const Autos = () => {
  const { cars } = useCars()
  const [search, setSearch] = useState('')
  const [brandFilter, setBrandFilter] = useState('')
  const [priceFilter, setPriceFilter] = useState('')

  const brands = useMemo(
    () => [...new Set(cars.map((c) => c.marca))].sort(),
    [cars]
  )

  const filtered = useMemo(() => {
    return cars.filter((car) => {
      const matchesSearch =
        !search ||
        `${car.marca} ${car.modelo}`.toLowerCase().includes(search.toLowerCase())
      const matchesBrand = !brandFilter || car.marca === brandFilter
      let matchesPrice = true
      if (priceFilter === '150001') {
        matchesPrice = car.precio > 150000
      } else if (priceFilter) {
        matchesPrice = car.precio <= Number(priceFilter)
      }
      return matchesSearch && matchesBrand && matchesPrice
    })
  }, [cars, search, brandFilter, priceFilter])

  const clearFilters = () => {
    setSearch('')
    setBrandFilter('')
    setPriceFilter('')
  }

  const hasFilters = search || brandFilter || priceFilter

  return (
    <div className="autos-page">
      <Header
        title="Catálogo de Autos"
        subtitle={`${filtered.length} vehículo${filtered.length !== 1 ? 's' : ''} disponible${filtered.length !== 1 ? 's' : ''}`}
      />

      <div className="autos-page__content">
        <aside className="autos-page__filters">
          <div className="autos-page__filter-header">
            <h3 className="autos-page__filter-title">Filtros</h3>
            {hasFilters && (
              <button className="autos-page__clear-link" onClick={clearFilters} type="button">
                Limpiar
              </button>
            )}
          </div>

          <div className="autos-page__filter-group">
            <label>Buscar</label>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Marca o modelo..."
            />
          </div>

          <div className="autos-page__filter-group">
            <label>Marca</label>
            <select
              className="autos-page__select"
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
            >
              <option value="">Todas las marcas</option>
              {brands.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div className="autos-page__filter-group">
            <label>Precio</label>
            <select
              className="autos-page__select"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
            >
              {PRICE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </aside>

        <main className="autos-page__list">
          <CarList cars={filtered} />
        </main>
      </div>
    </div>
  )
}

export default Autos
