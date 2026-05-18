import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">
            AUTO<span>ELITE</span>
          </span>
          <p className="footer__tagline">Tu concesionaria premium de confianza.</p>
        </div>

        <div className="footer__links">
          <h4>Navegación</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/autos">Catálogo</Link></li>
            <li><Link to="/admin">Admin</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer__contact">
          <h4>Contacto</h4>
          <p>info@autoelite.com</p>
          <p>+54 11 5555-1234</p>
          <p>Puebla, Mexico</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {year} AutoElite. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
