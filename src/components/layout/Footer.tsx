import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/data/site.config'

export function Footer() {
  return (
    <footer className="site-footer">
      <span>
        © {new Date().getFullYear()} {siteConfig.name}
      </span>
      <a href={siteConfig.github} target="_blank" rel="noreferrer">
        GitHub <ArrowUpRight size={13} aria-hidden="true" />
      </a>
      <a className="back-to-top" href="#top">
        回到顶部 ↑
      </a>
    </footer>
  )
}
