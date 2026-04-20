import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div>
          <h3 className="site-footer__brand-name">
            Favetta<span> ADV</span>
          </h3>
          <p className="site-footer__brand-tag">
            Marketing che porta clienti. Non like. Non promesse. Non tendenze.
          </p>
        </div>

        <div>
          <p className="site-footer__col-title">Servizi</p>
          <ul className="site-footer__list">
            <li><Link to="/servizi">Video Marketing</Link></li>
            <li><Link to="/servizi">Campagne Ads</Link></li>
            <li><Link to="/servizi">Strategia 360°</Link></li>
            <li><Link to="/servizi">Sito &amp; Funnel</Link></li>
          </ul>
        </div>

        <div>
          <p className="site-footer__col-title">Agenzia</p>
          <ul className="site-footer__list">
            <li><Link to="/metodo">Il Metodo</Link></li>
            <li><Link to="/casi">Case Studies</Link></li>
            <li><Link to="/agenzia">Chi siamo</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contatti">Contatti</Link></li>
          </ul>
        </div>

        <div>
          <p className="site-footer__col-title">Seguici</p>
          <ul className="site-footer__list">
            <li><a href="https://www.instagram.com/favetta_adv" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer">YouTube</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© 2026 Favetta ADV — P.IVA 05439300269</span>
        <span>Via Dotti, 59 — 31100 Treviso</span>
        <span>
          <Link to="/privacy">Privacy</Link> · <Link to="/cookie">Cookie</Link>
        </span>
      </div>
    </footer>
  )
}
