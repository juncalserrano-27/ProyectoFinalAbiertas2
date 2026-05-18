import { Link } from 'react-router-dom'
import { useCars } from '../context/CarsContext'
import CarList from '../components/CarList/CarList'
import Button from '../components/Button/Button'
import './Home.css'

const Home = () => {
  const { cars } = useCars()
  const featured = cars.slice(0, 3)

  return (
    <div className="home">
      {/* HERO */}
      <section className="home__hero">
        <div className="home__hero-content">
          <span className="home__hero-badge">Concesionaria Premium</span>
          <h1 className="home__hero-title">
            Conduce el Auto<br />
            <span>de tus Sueños</span>
          </h1>
          <p className="home__hero-text">
            Descubrí nuestra selección exclusiva de los mejores autos deportivos y de
            lujo del mundo. Calidad garantizada, financiación disponible.
          </p>
          <div className="home__hero-actions">
            <Link to="/autos">
              <Button variant="primary" size="lg">Ver Catálogo</Button>
            </Link>
            <Link to="/contacto">
              <Button variant="ghost" size="lg">Contáctanos</Button>
            </Link>
          </div>
          <div className="home__hero-stats">
            <div className="home__stat">
              <strong>{cars.length}+</strong>
              <span>Vehículos</span>
            </div>
            <div className="home__stat">
              <strong>10+</strong>
              <span>Marcas</span>
            </div>
            <div className="home__stat">
              <strong>100%</strong>
              <span>Garantía</span>
            </div>
          </div>
        </div>
        <div className="home__hero-visual">
          <div className="home__hero-glow" />
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80&auto=format"
            alt="Porsche 911 en concesionaria AutoElite"
            className="home__hero-img"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        </div>
      </section>

      {/* AUTOS DESTACADOS */}
      <section className="home__featured">
        <div className="home__section-header">
          <h2>Autos Destacados</h2>
          <Link to="/autos" className="home__see-all">Ver todos →</Link>
        </div>
        <div className="home__featured-list">
          <CarList cars={featured} />
        </div>
      </section>

      {/* POR QUÉ ELEGIRNOS */}
      <section className="home__why">
        <h2 className="home__why-title">¿Por qué elegirnos?</h2>
        <div className="home__why-grid">
          {[
            {
              icon: '🏆',
              title: 'Calidad Premium',
              text: 'Solo los mejores vehículos de las marcas más prestigiosas del mundo.',
            },
            {
              icon: '🔧',
              title: 'Servicio Técnico',
              text: 'Mecánicos certificados y repuestos originales para todos los modelos.',
            },
            {
              icon: '💳',
              title: 'Financiación',
              text: 'Planes de pago flexibles adaptados a tus necesidades y posibilidades.',
            },
            {
              icon: '🛡️',
              title: 'Garantía Total',
              text: 'Todos nuestros autos cuentan con garantía completa y revisión previa.',
            },
          ].map(({ icon, title, text }) => (
            <div key={title} className="home__why-card">
              <span className="home__why-icon">{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
