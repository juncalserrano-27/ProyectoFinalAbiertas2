import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <svg className="navbar__icon" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M21 10H20L17.5 4H6.5L4 10H3C1.9 10 1 10.9 1 12V13C1 14.1 1.9 15 3 15H4C4 15.6 4.4 16 5 16H6C6.6 16 7 15.6 7 15H17C17 15.6 17.4 16 18 16H19C19.6 16 20 15.6 20 15H21C22.1 15 23 14.1 23 13V12C23 10.9 22.1 10 21 10ZM7.5 5.5H16.5L18.5 10H5.5L7.5 5.5ZM6 13C5.4 13 5 12.6 5 12C5 11.4 5.4 11 6 11C6.6 11 7 11.4 7 12C7 12.6 6.6 13 6 13ZM18 13C17.4 13 17 12.6 17 12C17 11.4 17.4 11 18 11C18.6 11 19 11.4 19 12C19 12.6 18.6 13 18 13Z"
              fill="currentColor"
            />
          </svg>
          AUTO<span>ELITE</span>
        </NavLink>

        <ul className="navbar__menu">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `navbar__link${isActive ? ' navbar__link--active' : ''}`
              }
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/autos"
              className={({ isActive }) =>
                `navbar__link${isActive ? ' navbar__link--active' : ''}`
              }
            >
              Catálogo
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/marcas"
              className={({ isActive }) =>
                `navbar__link${isActive ? ' navbar__link--active' : ''}`
              }
            >
              Fabricantes
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `navbar__link${isActive ? ' navbar__link--active' : ''}`
              }
            >
              Admin
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contacto"
              className={({ isActive }) =>
                `navbar__link${isActive ? ' navbar__link--active' : ''}`
              }
            >
              Contacto
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
