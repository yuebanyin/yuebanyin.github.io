import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Workflow } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { capabilities } from '@/data/capabilities'
import { siteConfig } from '@/data/site.config'
import { text } from '@/lib/localization'

export function BentoSection() {
  return (
    <section className="section page-width" id="about">
      <SectionHeader
        eyebrow="01 — ABOUT"
        title={text(siteConfig.profile.aboutTitle)}
        description={text(siteConfig.profile.aboutDescription)}
      />
      <div className="bento-grid">
        <SpotlightCard className="bento-card bento-card--capabilities">
          <div className="card-topline">
            <span className="card-icon">
              <Code2 size={17} />
            </span>
            <span className="mono-label">HOW I WORK</span>
          </div>
          <div className="capability-list">
            {capabilities.map((capability, index) => (
              <motion.article
                className="capability-row"
                key={capability.title['zh-CN']}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
              >
                <div>
                  <h3>{text(capability.title)}</h3>
                  <p>{text(capability.description)}</p>
                </div>
                <div className="tag-row">
                  {capability.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </SpotlightCard>
        <SpotlightCard className="bento-card bento-card--experience">
          <div className="card-topline">
            <span className="card-icon">
              <Workflow size={17} />
            </span>
            <span className="mono-label">EXPERIENCE</span>
          </div>
          <div className="experience-number">
            {siteConfig.yearsExperience}
            <span> yrs</span>
          </div>
          <p>软件研发与前端工程经验</p>
          <div className="card-rule" />
          <div className="impact-list">
            <p>
              <strong>−42%</strong>
              <span>构建体积 · 如意游戏平台</span>
            </p>
            <p>
              <strong>−2s</strong>
              <span>首屏加载 · 如意游戏平台</span>
            </p>
            <p>
              <strong>−30%</strong>
              <span>首页渲染 · Expedia Hotels.com</span>
            </p>
          </div>
        </SpotlightCard>
        <SpotlightCard className="bento-card bento-card--principle">
          <span className="mono-label">AI AGENT EVALUATION</span>
          <blockquote>Build + Sanity Check</blockquote>
          <p className="evaluation-copy">
            参与 Terminal-Bench 2 评测工程，以构建与执行双重门禁检查用例质量。
          </p>
          <a href="#projects" className="subtle-link">
            查看个人项目 <ArrowUpRight size={14} />
          </a>
        </SpotlightCard>
      </div>
    </section>
  )
}
