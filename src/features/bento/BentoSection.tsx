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
          <p className="muted-copy">持续学习，保持好奇，也重视把事情做好。</p>
        </SpotlightCard>
        <SpotlightCard className="bento-card bento-card--principle">
          <span className="mono-label">A WORKING PRINCIPLE</span>
          <blockquote>{text(siteConfig.profile.principle)}</blockquote>
          <a href="#projects" className="subtle-link">
            从正在做的项目开始 <ArrowUpRight size={14} />
          </a>
        </SpotlightCard>
      </div>
    </section>
  )
}
