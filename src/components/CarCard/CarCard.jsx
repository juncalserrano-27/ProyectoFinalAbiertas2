import { Link } from 'react-router-dom'
import './CarCard.css'

const CarCard = ({ car }) => {
  const { id, marca, modelo, año, precio, imagen } = car

  const formattedPrice = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(precio)

  return (
    <article className="car-card">
      <div className="car-card__image-wrap">
        <img
          src={imagen}
          alt={`${marca} ${modelo}`}
          className="car-card__image"
          onError={(e) => {
            e.target.src = 'https://placehold.co/400x250/1a1a1a/555555?text=AutoElite'
          }}
        />
        <span className="car-card__year">{año}</span>
      </div>
      <div className="car-card__body">
        <span className="car-card__brand">{marca}</span>
        <h3 className="car-card__model">{modelo}</h3>
        <div className="car-card__footer">
          <span className="car-card__price">{formattedPrice}</span>
          <Link to={`/autos/${id}`} className="car-card__btn">
            Ver Detalle
          </Link>
        </div>
      </div>
    </article>
  )
}

export default CarCard
