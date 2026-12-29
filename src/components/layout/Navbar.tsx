import { ArrowUpRight, Menu } from 'lucide-react'
import { useState } from 'react'
import { navigation } from '@/data/navigation'
import { siteConfig } from '@/data/site.config'
import { text } from '@/lib/localization'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Danni Yin，回到首页">
        <span className="wordmark-mark">DY</span>
        <span>{siteConfig.name}</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <Menu size={19} aria-hidden="true" />
      </button>
      <nav
        className={`main-nav${menuOpen ? ' main-nav--open' : ''}`}
        aria-label="主导航"
      >
        {navigation.map((item) => (
          <a
            href={item.href}
            key={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {text(item.label)}
          </a>
        ))}
        <a
          className="nav-contact"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          联系我 <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
