import { useState } from 'react'
import { useCars } from '../context/CarsContext'
import Header from '../components/Header/Header'
import CarForm from '../components/CarForm/CarForm'
import Button from '../components/Button/Button'
import Modal from '../components/Modal/Modal'
import './Admin.css'

const Admin = () => {
  const { cars, addCar, updateCar, deleteCar } = useCars()
  const [showForm, setShowForm] = useState(false)
  const [editingCar, setEditingCar] = useState(null)
  const [deleteModal, setDeleteModal] = useState({
    open: false,
    carId: null,
    carName: '',
  })

  const handleSubmit = (carData) => {
    if (editingCar) {
      updateCar(editingCar.id, carData)
    } else {
      addCar(carData)
    }
    setShowForm(false)
    setEditingCar(null)
  }

  const handleEdit = (car) => {
    setEditingCar(car)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDeleteClick = (car) => {
    setDeleteModal({
      open: true,
      carId: car.id,
      carName: `${car.marca} ${car.modelo}`,
    })
  }

  const confirmDelete = () => {
    deleteCar(deleteModal.carId)
    setDeleteModal({ open: false, carId: null, carName: '' })
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingCar(null)
  }

  return (
    <div className="admin-page">
      <Header
        title="Panel de Administración"
        subtitle="Gestionar el inventario de vehículos"
      >
        {!showForm && (
          <Button
            variant="primary"
            onClick={() => {
              setEditingCar(null)
              setShowForm(true)
            }}
          >
            + Agregar Auto
          </Button>
        )}
      </Header>

      <div className="admin-page__content">
        {showForm && (
          <div className="admin-page__form-section">
            <CarForm
              onSubmit={handleSubmit}
              editingCar={editingCar}
              onCancel={handleCancel}
            />
          </div>
        )}

        <div className="admin-page__table-section">
          <h2 className="admin-page__section-title">
            Inventario — {cars.length} vehículo{cars.length !== 1 ? 's' : ''}
          </h2>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Marca</th>
                  <th>Modelo</th>
                  <th>Año</th>
                  <th>Precio</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car) => (
                  <tr key={car.id}>
                    <td>
                      <img
                        src={car.imagen}
                        alt={`${car.marca} ${car.modelo}`}
                        className="admin-table__img"
                        onError={(e) => {
                          e.target.src =
                            'https://placehold.co/80x50/242424/555555?text=Auto'
                        }}
                      />
                    </td>
                    <td className="admin-table__brand">{car.marca}</td>
                    <td className="admin-table__model">{car.modelo}</td>
                    <td className="admin-table__year">{car.año}</td>
                    <td className="admin-table__price">
                      {new Intl.NumberFormat('es-AR', {
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0,
                      }).format(car.precio)}
                    </td>
                    <td>
                      <div className="admin-table__actions">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleEdit(car)}
                        >
                          Editar
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteClick(car)}
                        >
                          Eliminar
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal
        isOpen={deleteModal.open}
        title="Eliminar Vehículo"
        message={`¿Estás seguro de que querés eliminar el ${deleteModal.carName}? Esta acción no se puede deshacer.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModal({ open: false, carId: null, carName: '' })}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  )
}

export default Admin
