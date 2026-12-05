import { LogoIcon } from '../Icons/Icons'
import './Header.css'

const links = ['Главная', 'Музыка', 'Сообщества', 'Друзья']

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="header__logo">
          <LogoIcon />
          <span>MECK</span>
        </a>

        <nav className="header__nav">
          {links.map((link, i) => (
            <a
              key={link}
              href="#"
              className={`header__link${i === 0 ? ' header__link--active' : ''}`}
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
