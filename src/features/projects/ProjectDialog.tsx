import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { projects } from '@/data/projects'
import { text } from '@/lib/localization'

interface ProjectDialogProps {
  project: (typeof projects)[number] | null
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !project) return
    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [project])

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {project && (
        <div className="dialog-content">
          <button
            className="icon-button dialog-close"
            type="button"
            aria-label="关闭项目详情"
            onClick={onClose}
            autoFocus
          >
            <X size={18} />
          </button>
          <p className="eyebrow">{text(project.category)}</p>
          <h2 id="project-dialog-title">{project.name}</h2>
          <p className="dialog-description">{text(project.context)}</p>
          <div className="dialog-detail">
            <span className="mono-label">MY ROLE</span>
            <p>{text(project.role)}</p>
          </div>
          <div className="dialog-detail">
            <span className="mono-label">NOTES</span>
            <ul>
              {project.highlights.map((highlight, index) => (
                <li key={`${project.id}-highlight-${index}`}>
                  {text(highlight)}
                </li>
              ))}
            </ul>
          </div>
          <div className="tag-row dialog-tags">
            {project.stack.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
          {project.href && (
            <a
              className="button button--secondary dialog-link"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              在 GitHub 查看项目 <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      )}
    </dialog>
  )
}
