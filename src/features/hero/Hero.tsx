import { motion } from 'framer-motion'
import type { PointerEvent } from 'react'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { LinkButton } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { siteConfig } from '@/data/site.config'
import { text } from '@/lib/localization'

export function Hero() {
  function handleOrbitPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5

    event.currentTarget.style.setProperty('--pointer-x', `${offsetX * 12}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${offsetY * 12}px`)
  }

  function handleOrbitPointerLeave(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty('--pointer-x', '0px')
    event.currentTarget.style.setProperty('--pointer-y', '0px')
  }

  return (
    <section className="hero page-width" aria-labelledby="hero-title">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Badge tone="accent">
          <span className="status-dot" />
          {text(siteConfig.availability)}
        </Badge>
        <p className="hero-kicker">SOFTWARE · AI · PRODUCT</p>
        <h1 id="hero-title">
          {text(siteConfig.profile.headline[0])}
          <br />
          <span>{text(siteConfig.profile.headline[1])}</span>
        </h1>
        <p className="hero-intro">
          你好，我是{' '}
          <strong>
            {siteConfig.name}（{siteConfig.nameZh}）
          </strong>
          。 {text(siteConfig.profile.intro)}
        </p>
        <div className="hero-actions">
          <LinkButton href="#projects" variant="primary">
            查看精选项目 <ArrowDown size={15} aria-hidden="true" />
          </LinkButton>
          <LinkButton
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            variant="text"
          >
            GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </LinkButton>
        </div>
      </motion.div>
      <motion.aside
        className="hero-aside"
        aria-label="个人简介"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.7 }}
      >
        <div
          className="orbit-mark"
          aria-hidden="true"
          onPointerMove={handleOrbitPointerMove}
          onPointerLeave={handleOrbitPointerLeave}
        >
          <div className="orbit orbit--one" />
          <div className="orbit orbit--two" />
          <div className="orbit-core">
            <Sparkles size={20} />
          </div>
          <span className="orbit-node" />
        </div>
        <p className="aside-label">{text(siteConfig.profile.asideLabel)}</p>
        <p className="aside-copy">{text(siteConfig.profile.asideCopy)}</p>
        <span className="aside-index">01 / 04</span>
      </motion.aside>
    </section>
  )
}
