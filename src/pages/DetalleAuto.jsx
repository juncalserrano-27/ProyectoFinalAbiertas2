import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCars } from '../context/CarsContext'
import Button from '../components/Button/Button'
import './DetalleAuto.css'

const DetalleAuto = () => {
  const { id } = useParams()
  const { cars } = useCars()
  const navigate = useNavigate()

  const car = cars.find((c) => c.id === Number(id))

  if (!car) {
    return (
      <div className="detalle-not-found">
        <span className="detalle-not-found__icon">🚗</span>
        <h2>Auto no encontrado</h2>
        <p>El vehículo que buscás no existe o fue eliminado del catálogo.</p>
        <Link to="/autos">
          <Button variant="primary">Volver al Catálogo</Button>
        </Link>
      </div>
    )
  }

  const formattedPrice = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(car.precio)

  return (
    <div className="detalle-page">
      <div className="detalle-page__inner">
        <button className="detalle-page__back" onClick={() => navigate(-1)}>
          ← Volver
        </button>

        <div className="detalle-page__grid">
          {/* Imagen */}
          <div className="detalle-page__image-section">
            <img
              src={car.imagen}
              alt={`${car.marca} ${car.modelo}`}
              className="detalle-page__image"
              onError={(e) => {
                e.target.src = 'https://placehold.co/800x500/1a1a1a/555555?text=AutoElite'
              }}
            />
          </div>

          {/* Info */}
          <div className="detalle-page__info">
            <span className="detalle-page__brand">{car.marca}</span>
            <h1 className="detalle-page__title">{car.modelo}</h1>

            <div className="detalle-page__specs">
              <div className="detalle-page__spec">
                <span className="detalle-page__spec-label">Año</span>
                <span className="detalle-page__spec-value">{car.año}</span>
              </div>
              <div className="detalle-page__spec">
                <span className="detalle-page__spec-label">Marca</span>
                <span className="detalle-page__spec-value">{car.marca}</span>
              </div>
              <div className="detalle-page__spec">
                <span className="detalle-page__spec-label">Modelo</span>
                <span className="detalle-page__spec-value">{car.modelo}</span>
              </div>
            </div>

            <div className="detalle-page__price-section">
              <span className="detalle-page__price-label">Precio</span>
              <span className="detalle-page__price">{formattedPrice}</span>
            </div>

            <div className="detalle-page__description">
              <h3>Descripción</h3>
              <p>{car.descripcion}</p>
            </div>

            <div className="detalle-page__actions">
              <Link to="/contacto">
                <Button variant="primary" size="lg">Consultar Disponibilidad</Button>
              </Link>
              <Link to="/admin">
                <Button variant="secondary" size="lg">Ir a Admin</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetalleAuto
