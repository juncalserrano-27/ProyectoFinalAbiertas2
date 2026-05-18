import { useState, useEffect } from 'react'
import Input from '../Input/Input'
import Button from '../Button/Button'
import './CarForm.css'

const emptyForm = {
  marca: '',
  modelo: '',
  año: '',
  precio: '',
  imagen: '',
  descripcion: '',
}

const CarForm = ({ onSubmit, editingCar, onCancel }) => {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (editingCar) {
      setForm({
        marca: editingCar.marca,
        modelo: editingCar.modelo,
        año: String(editingCar.año),
        precio: String(editingCar.precio),
        imagen: editingCar.imagen,
        descripcion: editingCar.descripcion,
      })
    } else {
      setForm(emptyForm)
    }
  }, [editingCar])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...form,
      año: Number(form.año),
      precio: Number(form.precio),
    })
    setForm(emptyForm)
  }

  return (
    <form className="car-form" onSubmit={handleSubmit}>
      <h3 className="car-form__title">
        {editingCar ? '✏️ Editar Vehículo' : '➕ Agregar Nuevo Vehículo'}
      </h3>

      <div className="car-form__grid">
        <Input
          label="Marca"
          name="marca"
          value={form.marca}
          onChange={handleChange}
          placeholder="ej: Ferrari"
          required
        />
        <Input
          label="Modelo"
          name="modelo"
          value={form.modelo}
          onChange={handleChange}
          placeholder="ej: 488 GTB"
          required
        />
        <Input
          label="Año"
          name="año"
          type="number"
          value={form.año}
          onChange={handleChange}
          placeholder="ej: 2023"
          required
          min="1900"
          max="2030"
        />
        <Input
          label="Precio (USD)"
          name="precio"
          type="number"
          value={form.precio}
          onChange={handleChange}
          placeholder="ej: 280000"
          required
          min="0"
        />
        <Input
          label="URL de Imagen"
          name="imagen"
          value={form.imagen}
          onChange={handleChange}
          placeholder="https://..."
          className="car-form__full"
        />
      </div>

      <div className="car-form__field car-form__full">
        <label className="car-form__label" htmlFor="descripcion">
          Descripción
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          className="car-form__textarea"
          placeholder="Describe las características del vehículo..."
          rows={4}
          required
        />
      </div>

      <div className="car-form__actions">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} type="button">
            Cancelar
          </Button>
        )}
        <Button type="submit" variant="primary">
          {editingCar ? 'Guardar Cambios' : 'Agregar Auto'}
        </Button>
      </div>
    </form>
  )
}

export default CarForm
