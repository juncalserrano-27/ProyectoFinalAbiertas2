import CarCard from '../CarCard/CarCard'
import './CarList.css'

const CarList = ({ cars }) => {
  if (!cars || cars.length === 0) {
    return (
      <div className="car-list__empty">
        <span className="car-list__empty-icon">🔍</span>
        <p>No se encontraron autos con los filtros seleccionados.</p>
      </div>
    )
  }

  return (
    <div className="car-list">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  )
}

export default CarList
