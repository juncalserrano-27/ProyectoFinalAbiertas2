import { useState, useEffect } from 'react'
import Header from '../components/Header/Header'
import SearchBar from '../components/SearchBar/SearchBar'
import './Marcas.css'

const Marcas = () => {
  const [marcas, setMarcas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  // Carga fabricantes desde la API pública de la NHTSA al montar el componente
  useEffect(() => {
    const fetchMarcas = async () => {
      try {
        const response = await fetch(
          'https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json'
        )
        if (!response.ok) throw new Error('No se pudo obtener la lista de fabricantes')
        const data = await response.json()
        setMarcas(data.Results)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMarcas()
  }, [])

  const filtered = marcas.filter((m) =>
    m.MakeName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="marcas-page">
      <Header
        title="Fabricantes del Mundo"
        subtitle={
          loading
            ? 'Cargando fabricantes...'
            : `${filtered.length} fabricante${filtered.length !== 1 ? 's' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`
        }
      />

      <div className="marcas-page__content">
        <div className="marcas-page__search">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Buscar fabricante..."
          />
        </div>

        {loading && <p className="marcas-page__feedback">Cargando fabricantes...</p>}
        {error && <p className="marcas-page__feedback marcas-page__feedback--error">{error}</p>}

        {!loading && !error && filtered.length === 0 && (
          <p className="marcas-page__feedback">
            No se encontraron fabricantes con &quot;{search}&quot;.
          </p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <ul className="marcas-page__grid">
            {filtered.map((marca) => (
              <li key={marca.MakeId} className="marcas-page__card">
                <span className="marcas-page__id">#{marca.MakeId}</span>
                <span className="marcas-page__name">{marca.MakeName}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Marcas
