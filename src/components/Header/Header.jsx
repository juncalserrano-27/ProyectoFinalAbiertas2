import './Header.css'

const Header = ({ title, subtitle, children }) => {
  return (
    <header className="page-header">
      <div className="page-header__inner">
        <div className="page-header__text">
          <h1 className="page-header__title">{title}</h1>
          {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
        </div>
        {children && <div className="page-header__actions">{children}</div>}
      </div>
    </header>
  )
}

export default Header
