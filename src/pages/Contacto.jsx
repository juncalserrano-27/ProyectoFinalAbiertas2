import { useState } from 'react'
import Header from '../components/Header/Header'
import Button from '../components/Button/Button'
import Input from '../components/Input/Input'
import './Contacto.css'

const Contacto = () => {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
  })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ nombre: '', email: '', telefono: '', mensaje: '' })
  }

  return (
    <div className="contacto-page">
      <Header
        title="Contacto"
        subtitle="Estamos para ayudarte a encontrar tu auto ideal"
      />

      <div className="contacto-page__content">
        {/* INFORMACIÓN */}
        <div className="contacto-info-card">
          <h2 className="contacto-info-card__title">AutoElite Concesionaria</h2>
          <p className="contacto-info-card__text">
            Somos una concesionaria premium con más de 20 años de experiencia en el
            mercado automotor. Nuestro compromiso es ofrecerte la mejor selección de
            vehículos con el servicio más profesional y personalizado.
          </p>

          <div className="contacto-info-list">
            {[
              { icon: '📍', label: 'Dirección', value: 'Av. del Libertador 1234, Buenos Aires' },
              { icon: '📞', label: 'Teléfono', value: '+54 11 5555-1234' },
              { icon: '✉️', label: 'Email', value: 'info@autoelite.com' },
              { icon: '🕐', label: 'Horario', value: 'Lun–Vie: 9:00–18:00 · Sáb: 9:00–14:00' },
            ].map(({ icon, label, value }) => (
              <div key={label} className="contacto-info-item">
                <span className="contacto-info-item__icon">{icon}</span>
                <div>
                  <strong>{label}</strong>
                  <p>{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="contacto-brands">
            <p className="contacto-brands__label">Marcas disponibles</p>
            <div className="contacto-brands__list">
              {['Ferrari', 'Porsche', 'BMW', 'Mercedes-Benz', 'Lamborghini', 'Ford', 'Audi', 'Toyota'].map((m) => (
                <span key={m} className="contacto-brands__tag">{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* FORMULARIO */}
        <div className="contacto-form-section">
          {sent ? (
            <div className="contacto-success">
              <span className="contacto-success__icon">✅</span>
              <h3>¡Mensaje enviado!</h3>
              <p>
                Nos pondremos en contacto contigo a la brevedad. ¡Gracias por tu
                consulta!
              </p>
              <Button variant="primary" onClick={() => setSent(false)}>
                Enviar otro mensaje
              </Button>
            </div>
          ) : (
            <form className="contacto-form" onSubmit={handleSubmit}>
              <h3 className="contacto-form__title">Envianos un mensaje</h3>

              <div className="contacto-form__grid">
                <Input
                  label="Nombre completo"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                />
                <Input
                  label="Teléfono (opcional)"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="+54 11 ..."
                  className="contacto-form__full"
                />
              </div>

              <div className="contacto-form__field">
                <label className="contacto-form__label" htmlFor="mensaje">
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={form.mensaje}
                  onChange={handleChange}
                  className="contacto-form__textarea"
                  placeholder="¿En qué podemos ayudarte? Consultá por disponibilidad, precios o financiación..."
                  rows={5}
                  required
                />
              </div>

              <Button type="submit" variant="primary" size="lg">
                Enviar Mensaje
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Contacto
