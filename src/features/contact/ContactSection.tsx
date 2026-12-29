import { ArrowUpRight, Check, Copy, Github, Mail } from 'lucide-react'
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
            aria-label={
              state === 'copied'
                ? '邮箱已复制'
                : state === 'error'
                  ? '复制邮箱失败'
                  : `复制邮箱：${siteConfig.email}`
            }
            onClick={() => void copy(siteConfig.email)}
          >
            {siteConfig.email}
            {state === 'copied' ? <Check size={15} /> : <Copy size={15} />}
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
