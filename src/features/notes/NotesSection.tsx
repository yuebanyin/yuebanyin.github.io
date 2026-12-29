import { ArrowUpRight, BookOpen } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { notes } from '@/data/notes'
import { text } from '@/lib/localization'

export function NotesSection() {
  return (
    <section className="section page-width notes-section" id="notes">
      <SectionHeader
        eyebrow="03 — FIELD NOTES"
        title="写下来，想清楚"
        description="工程实践里的问题、判断与偶尔值得记住的答案。"
      />
      <div className="notes-list">
        {notes.map((note, index) => (
          <article className="note-row" key={note.id}>
            <span className="note-index">0{index + 1}</span>
            <div className="note-copy">
              <span className="mono-label">{text(note.topic)}</span>
              <h3>{text(note.title)}</h3>
              <p>{text(note.summary)}</p>
            </div>
            {note.href ? (
              <a
                className="icon-button"
                href={note.href}
                aria-label={`阅读：${text(note.title)}`}
              >
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="note-coming" aria-label="内容整理中">
                <BookOpen size={16} />
              </span>
            )}
          </article>
        ))}
      </div>
      <p className="notes-footnote">文章正在整理中，准备好后会在这里出现。</p>
    </section>
  )
}
