import { ArrowUpRight, Copy, Github, Mail } from 'lucide-react'
import { Button, LinkButton } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { siteConfig } from '@/data/site.config'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { text } from '@/lib/localization'

export function ContactSection() {
  const { state, copy } = useCopyToClipboard()
  const emailConfigured = siteConfig.email.length > 0

  return (
    <section className="section contact-section page-width" id="contact">
      <SectionHeader
        eyebrow="04 — SAY HELLO"
        title={text(siteConfig.profile.contactTitle)}
        description={text(siteConfig.profile.contactDescription)}
      />
      <div className="contact-actions">
        {emailConfigured ? (
          <Button
            variant="primary"
            type="button"
            onClick={() => void copy(siteConfig.email)}
          >
            {state === 'copied'
              ? '邮箱已复制'
              : state === 'error'
                ? '复制失败，请稍后重试'
                : '复制邮箱'}
            {state === 'error' ? <Mail size={15} /> : <Copy size={15} />}
          </Button>
        ) : (
          <span className="email-placeholder">
            <Mail size={15} /> 邮箱地址待补充
          </span>
        )}
        <LinkButton
          href={siteConfig.github}
          target="_blank"
          rel="noreferrer"
          variant="secondary"
        >
          <Github size={15} /> GitHub <ArrowUpRight size={14} />
        </LinkButton>
      </div>
    </section>
  )
}
