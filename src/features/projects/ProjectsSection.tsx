import { useState } from 'react'
import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { projects } from '@/data/projects'
import { text } from '@/lib/localization'
import { ProjectDialog } from './ProjectDialog'

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<
    (typeof projects)[number] | null
  >(null)

  return (
    <section className="section page-width" id="projects">
      <SectionHeader
        eyebrow="02 — SELECTED WORK"
        title="自己动手验证想法"
        description="两个个人项目，分别探索流式对话体验与可复核的模型评测。"
      />
      <div className="project-grid">
        {projects.map((project, index) => (
          <button
            className="project-trigger"
            type="button"
            key={project.id}
            onClick={() => setActiveProject(project)}
            aria-haspopup="dialog"
          >
            <SpotlightCard
              className={`project-card${index === 0 ? ' project-card--featured' : ''}`}
            >
              <div className="project-meta">
                <span className="mono-label">0{index + 1} / PROJECT</span>
                <MoveUpRight size={16} aria-hidden="true" />
              </div>
              <div className="project-content">
                <Badge tone="accent">{text(project.category)}</Badge>
                <h3>{project.name}</h3>
                <p>{text(project.description)}</p>
              </div>
              <div className="project-bottom">
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
                <span className="project-status">
                  <span className="status-dot" />
                  {text(project.status)}
                </span>
              </div>
            </SpotlightCard>
          </button>
        ))}
      </div>
      <a
        className="all-projects-link"
        href="https://github.com/yuebanyin"
        target="_blank"
        rel="noreferrer"
      >
        更多代码与实验 <ArrowUpRight size={14} aria-hidden="true" />
      </a>
      <ProjectDialog
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
