import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const isActive = (path) => location.pathname === path ? 'nav-active' : ''

  return (
    <nav className="navbar" role="navigation" aria-label="Navigazione principale">
      <Link className="navbar-logo" to="/">
        Favetta<span>ADV</span>
      </Link>

      <ul className="navbar-links">
        <li><Link to="/metodo"   className={isActive('/metodo')}>Il Metodo</Link></li>
        <li><Link to="/servizi"  className={isActive('/servizi')}>Servizi</Link></li>
        <li><Link to="/casi"     className={isActive('/casi')}>Casi</Link></li>
        <li><Link to="/agenzia"  className={isActive('/agenzia')}>Agenzia</Link></li>
        <li><Link to="/blog"     className={isActive('/blog')}>Blog</Link></li>
      </ul>

      <Link className="navbar-cta" to="/contatti">
        Prenota Call <span className="arrow">→</span>
      </Link>

      <button className="navbar-burger" aria-label="Apri menu">
        <span></span>
        <span></span>
      </button>
    </nav>
  )
}
